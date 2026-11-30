# AI · Security 기술 블로그

Linux, 네트워크, 웹 해킹, 패킷 분석 등 보안 전반의 실습 과정과 C언어 · 자료구조 학습, 개인 프로젝트 개발일지를 정리하는 블로그입니다. 단순 정리보다는 문제 해결 과정을 중심으로 기록합니다.


## 로컬 미리보기

Jekyll과 기존 게시물 주소를 유지한 화이트 톤의 개인 사이트입니다. 홈, 소개, 프로젝트, 글 목록을 제공하며 대표 프로젝트는 `_data/featured-projects.yml`에서 관리합니다. 글 원문은 기존 `_posts/`에 그대로 둡니다.

macOS에서 Homebrew Ruby를 사용하는 경우:

```sh
export PATH="/opt/homebrew/opt/ruby/bin:$PATH"
bundle install
bundle exec jekyll serve --safe --host 127.0.0.1 --port 4173
```

브라우저에서 `http://127.0.0.1:4173/`을 엽니다. 로컬 변경은 원격 push 전까지 공개 사이트에 반영되지 않습니다.

## 방문 횟수

공통 푸터 오른쪽 아래에 [Busuanzi](https://github.com/soxft/busuanzi)의 오늘·누적 방문자 수를 표시합니다. 오늘은 한국 시간 날짜별 방문자 수, 누적은 사이트 전체 방문자 수입니다. 서비스는 IP와 브라우저 정보를 바탕으로 만든 식별자를 사용하며, 브라우저에 저장한 식별자로 페이지 이동과 새로고침의 중복을 줄입니다. 이전 Hits 조회 횟수는 새 집계에 합산하지 않습니다.

카운터는 `JEKYLL_ENV=production`의 공개 사이트에서 집계합니다. 이동용 페이지와 로컬 미리보기는 집계에서 제외합니다. 수치를 불러오지 못하면 카운터를 숨깁니다.
