# V1.0 SVG홈페이지 — 스크롤하면 간판이 켜지는 홈페이지 첫 화면

Claude Code 스킬입니다. 구글 Flow(Nano Banana 3)로 만든 실사 그림 두 장
(간판 꺼짐·초저녁 / 간판 켜짐·밤)을 **SVG 마스크**로 겹쳐서,
스크롤할 때마다 카메라가 1층부터 옥상까지 다가가며 간판이 차례로 켜지고
하늘이 점점 밤으로 바뀌는 첫 화면을 만듭니다.

- 테두리 먼저 → 로고 → 글자 하나씩 "탁, 탁" 켜기
- 옥상 상자형 대형 간판
- 휴대폰에서도 위아래 빈 공간 없이 꽉 찬 화면
- 휴대폰 선 3개 메뉴 버튼
- (선택) Flow SVG Editor 로 그림을 배경·건물·간판·앞쪽 물체 층으로 나눠 SVG 로 받기

## 설치
```
git clone https://github.com/youtuber04/svg-homepage-skill "%USERPROFILE%\.claude\skills\V1.0 SVG홈페이지"
```
Claude Code 에서 `/V1.0 SVG홈페이지` 또는 "스크롤하면 간판 켜지는 홈페이지 만들어" 라고 하면 됩니다.

## 들어 있는 것
| 파일 | 내용 |
|---|---|
| `SKILL.md` | 전체 작업 순서(그림 만들기 → 좌표 → 홈페이지 → 확인·배포) |
| `references/flow_prompts.md` | Flow 프롬프트(꺼짐·수정·밤 켜짐) |
| `references/regions_example.json` | 간판 영역·켜지는 순서 예시 |
| `scripts/build_svg_hero.py` | 영역 JSON → SVG 마스크 첫 화면 조각 |
| `templates/` | 첫 화면 HTML·CSS·JS, 휴대폰 메뉴 |

## 라이선스
MIT
