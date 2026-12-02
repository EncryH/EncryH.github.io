(() => {
  const counter = document.querySelector('[data-visitor-site]');
  if (!counter) return;
  if (counter.dataset.visitorSite !== window.location.origin) {
    counter.hidden = true;
    return;
  }
  showVisitorCount(counter).catch(() => {
    // Keep the available count or the unavailable indicator.
  });

  async function showVisitorCount(counter) {
    const calendar = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const day = calendar.format();
    const headers = new Headers({
      'x-bsz-referer': `${counter.dataset.visitorSite}/__visitors/${day}`,
    });
    const identityKey = 'encryh-visitor-id';
    const snapshotKey = 'encryh-visitor-snapshot';
    const isCount = value => Number.isSafeInteger(value) && value >= 0;
    const render = today => {
      counter.textContent = `오늘 방문자 ${today.toLocaleString('ko-KR')}명`;
    };
    let cached;
    try {
      const identity = localStorage.getItem(identityKey);
      if (identity) headers.set('Authorization', `Bearer ${identity}`);
      cached = JSON.parse(localStorage.getItem(snapshotKey));
    } catch {
      // Live counts are still available when browser storage is restricted.
    }

    const snapshotAt = Date.parse(counter.dataset.visitorSnapshotAt);
    const snapshotToday = Number(counter.dataset.visitorSnapshotToday || NaN);
    const hasSnapshot = Number.isFinite(snapshotAt) && calendar.format(snapshotAt) === day && isCount(snapshotToday);
    if (cached?.day === day && isCount(cached.today) &&
        (!hasSnapshot || Date.parse(cached.capturedAt) > snapshotAt)) {
      render(cached.today);
    } else if (hasSnapshot) {
      render(snapshotToday);
    }

    // Visits use deduplicated counts, so retrying a request is safe.
    for (const method of ['POST', 'POST', 'GET']) {
      const controller = new AbortController();
      const deadline = setTimeout(() => controller.abort(), 4500);
      try {
        const response = await fetch('https://busuanzi.9420.ltd/api', {
          method,
          headers,
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!response.ok) continue;
        const { success, data } = await response.json();
        if (!success || !data) continue;
        const { page_uv: today } = data;
        if (!isCount(today)) continue;
        if (calendar.format() !== day) {
          counter.textContent = '오늘 방문자 —';
          return;
        }

        render(today);
        try {
          const identity = response.headers.get('Set-Bsz-Identity');
          if (identity) localStorage.setItem(identityKey, identity);
          localStorage.setItem(snapshotKey, JSON.stringify({
            day, today, capturedAt: new Date().toISOString(),
          }));
        } catch {
          // A storage restriction should not prevent the counts from appearing.
        }
        return;
      } catch {
        // Retry timeouts and network errors, then try the read-only endpoint.
      } finally {
        clearTimeout(deadline);
      }
    }
  }
})();
