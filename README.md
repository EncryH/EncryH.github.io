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

공통 푸터 오른쪽 아래에 [Hits](https://github.com/silentsoft/hits)의 오늘·누적 방문 횟수 배지를 표시합니다. 모든 페이지가 `encryh.github.io` 카운터를 공유하며, 이미지가 요청될 때 집계됩니다. 순방문자 수가 아니며 새로고침·테스트 요청도 포함됩니다. 기존 Google Analytics 기록은 합산하지 않습니다. 오늘의 기준은 집계 서비스의 서버 날짜입니다.

배지는 `JEKYLL_ENV=production` 빌드에서만 포함하고, 이동용 페이지에는 넣지 않습니다. 일반 로컬 미리보기는 집계하지 않습니다. 이미지 로딩에 실패하면 배지를 숨깁니다.
