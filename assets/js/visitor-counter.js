(() => {
  const counter = document.querySelector('[data-visitor-site]');
  if (!counter) return;
  if (counter.dataset.visitorSite !== window.location.origin) {
    counter.hidden = true;
    return;
  }
  showVisitorCount(counter).catch(() => {
    // The page already contains a dated snapshot.
  });

  async function showVisitorCount(counter) {
    const day = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format();
    const headers = new Headers({
      'x-bsz-referer': `${counter.dataset.visitorSite}/__visitors/${day}`,
    });
    const identityKey = 'encryh-visitor-id';
    const snapshotKey = 'encryh-visitor-snapshot';
    const isCount = value => Number.isSafeInteger(value) && value >= 0;
    const formatCount = value => isCount(value) ? `${value.toLocaleString('ko-KR')}명` : '—';
    const render = (today, total, suffix = '') => {
      counter.textContent = `오늘 ${formatCount(today)} · 누적 ${formatCount(total)}${suffix}`;
    };
    let cached;
    try {
      const identity = localStorage.getItem(identityKey);
      if (identity) headers.set('Authorization', `Bearer ${identity}`);
      cached = JSON.parse(localStorage.getItem(snapshotKey));
    } catch {
      // Live counts are still available when browser storage is restricted.
    }

    if (isCount(cached?.total) && Date.parse(cached.capturedAt) > Date.parse(counter.dataset.visitorSnapshotAt)) {
      render(cached.day === day ? cached.today : undefined, cached.total, ' (최근 집계)');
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
        const { page_uv: today, site_uv: total } = data;
        if (!isCount(today) || !isCount(total)) continue;

        render(today, total);
        try {
          const identity = response.headers.get('Set-Bsz-Identity');
          if (identity) localStorage.setItem(identityKey, identity);
          localStorage.setItem(snapshotKey, JSON.stringify({
            day, today, total, capturedAt: new Date().toISOString(),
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
