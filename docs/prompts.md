# 이미지 생성 프롬프트북 — 「포근이의 첫눈 오는 날」

> 사용법: 작업 카드의 **첨부 이미지를 순서대로 첨부**하고, 코드박스 안 프롬프트를 그대로 붙여넣어 생성합니다.
> 저장: `assets/img/<ID>.png` (예: `assets/img/C01.png`). 후보가 여러 장이면 `C01_v2.png`처럼 버전을 붙입니다.
> 진행 기록: `docs/asset-log.md`

## 공통 규격

| 항목 | 값 |
|---|---|
| 캐릭터·물건 | 1024×1024 PNG, **실제 투명 배경(알파)** — 흰 배경·바둑판 무늬는 투명이 아님 |
| 배경·장면 | 1536×1024로 생성 → Claude가 1536×864(16:9)로 잘라 씀. 위아래 8%에 중요한 것 두지 않기 |
| 글자 | 이미지 안에 글자·숫자·서명 금지 (글자는 코드로 표시) |
| 톤 | 따뜻한 파스텔 그림책, 색연필·수채 질감 (모든 프롬프트에 같은 문구 포함) |

## 제작 순서

1. **첫 검토 묶음:** C01 → B03 → I01 (세 계열의 톤 확정, 선생님 승인)
2. 캐릭터: C02 · C05 · C06 · C07 → (I01~I05 승인 후) C04 · C03
3. 물건: I02 ~ I26
4. 배경: B04 · B02 → (캐릭터 승인 후) B01
5. 장면: A01 ~ A05 · L01

---

## C01 — 포근이 기본 (기준 캐릭터) ⭐ 첫 검토 묶음

- **사용 화면:** 전체 / S1·S9 기준
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 없음 (첫 기준)
- **저장 이름:** `assets/img/C01.png`
- **통과 기준:** 곰 외에 아무것도 없음 / 반팔 티셔츠 / 테두리 없이 투명 / 귀엽되 유아틱하지 않음

```
Character design reference image of Pogeuni, an original baby bear character: honey-brown fluffy fur, round ears with light peach inner ears, cream-colored muzzle, small dark-brown nose, black dot eyes, rosy pink cheeks, chubby round body, about 2.5 heads tall, short arms and legs. He is wearing only a light butter-yellow short-sleeve summer t-shirt (no pants detail needed, fur legs visible). Standing facing the viewer, full body, arms relaxed at sides, calm friendly expression with a small smile. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## B03 — 눈밭 (빈 무대) ⭐ 첫 검토 묶음

- **사용 화면:** S5~S7, S9~S12 배경
- **규격:** 1536x1024 → 16:9
- **첨부 순서:** 이미지 1 = C01 — 스타일 기준만 (곰을 그리지 않음)
- **저장 이름:** `assets/img/B03.png`
- **통과 기준:** 가운데·아래가 비어 있음 / 캐릭터·물건 없음 / 위에 올릴 그림이 잘 보이도록 낮은 대비

```
Use attached image 1 only as the art-style reference; do not draw any character. A wide open snowy meadow in soft morning light: snow-covered pine trees and a large bare tree on the far left and far right edges, gentle rolling hills and pale lavender-blue sky with light snowfall. The horizon sits at about 42% of the image height. The whole center and the lower 60% must be a calm, mostly empty flat snow field with only very subtle texture, because characters and objects will be placed on top by code. No characters, no animals, no snowman, no objects. Wide landscape composition for a 16:9 slide: keep the top 8% and bottom 8% free of important content because the image will be cropped from 3:2 to 16:9. Full-bleed illustration, no frame, no border, no white margin. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I01 — 장갑 ⭐ 첫 검토 묶음

- **사용 화면:** S6·S9·S12, 활동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 없음 (첫 물건 기준)
- **저장 이름:** `assets/img/I01.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Illustrate a single object: a pair of knitted mittens in muted brick-red with a cream snowflake pattern, connected by a soft cream string. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## C02 — 포근이 덜덜 떨기

- **사용 화면:** S5, S9 (옷 0~1개)
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = C01 (승인본) — 캐릭터 정체성 기준
- **저장 이름:** `assets/img/C02.png`
- **통과 기준:** C01과 같은 곰으로 보임 / 떨고 있는 게 한눈에 보임 / 옷 추가 없음

```
Use attached image 1 as the exact character identity reference: same bear, same face, same fur color, same proportions, same butter-yellow short-sleeve t-shirt. Pogeuni, an original baby bear character: honey-brown fluffy fur, round ears with light peach inner ears, cream-colored muzzle, small dark-brown nose, black dot eyes, rosy pink cheeks, chubby round body, about 2.5 heads tall, short arms and legs. Pose: shivering from the cold, hugging himself with both arms, shoulders raised, knees pressed together, eyes squeezed slightly, small worried mouth, cheeks slightly pale lavender. A few tiny curved shiver marks beside his body are allowed (no text). Facing the viewer, full body. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## C04 — 포근이 목도리만 두름

- **사용 화면:** S9 (옷 2~4개)
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = C01 / 이미지 2 = I02 목도리 (승인본)
- **저장 이름:** `assets/img/C04.png`
- **통과 기준:** C01과 같은 곰 / 목도리가 I02와 같은 디자인 / 다른 옷 추가 없음

```
Use attached image 1 as the exact character identity reference (same bear, face, fur, proportions, same butter-yellow short-sleeve t-shirt). Use attached image 2 only as the design reference for the scarf. Pogeuni, an original baby bear character: honey-brown fluffy fur, round ears with light peach inner ears, cream-colored muzzle, small dark-brown nose, black dot eyes, rosy pink cheeks, chubby round body, about 2.5 heads tall, short arms and legs. He now wears the muted brick-red knitted scarf with cream stripes from image 2 wrapped around his neck, still in the t-shirt. Pose: standing facing the viewer, one paw touching the scarf, relieved small smile, only slightly cold. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## C03 — 포근이 겨울옷 완전 착용

- **사용 화면:** S7·S9 완료·S14
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = C01 / 이미지 2 = I01·I02·I03·I04·I05 승인본을 한 장에 모은 참고 이미지(없으면 C01만)
- **저장 이름:** `assets/img/C03.png`
- **통과 기준:** C01과 같은 곰 / 옷 5개가 모두 보임 / 옷 디자인이 I01~I05와 일치

```
Use attached image 1 as the exact character identity reference (same bear face, fur color and proportions). Pogeuni, an original baby bear character: honey-brown fluffy fur, round ears with light peach inner ears, cream-colored muzzle, small dark-brown nose, black dot eyes, rosy pink cheeks, chubby round body, about 2.5 heads tall, short arms and legs. He is now fully dressed for winter: cream-and-brick-red knitted beanie with a pompom, muted brick-red knitted scarf with cream stripes, dusty-blue hooded puffer jacket, muted red knitted mittens with a cream snowflake pattern, brown winter boots with cream fleece lining. If image 2 is attached, match those clothing designs exactly. Pose: standing facing the viewer, waving one mittened paw, big happy warm smile. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## C05 — 송이

- **사용 화면:** S6·S7·S14, 활동 장면
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = C01 — 스타일 기준만 (곰을 그리지 않음)
- **저장 이름:** `assets/img/C05.png`
- **통과 기준:** 곰이 그려지지 않음 / C01과 같은 그림책 안에 있는 인물로 보임

```
Use attached image 1 only as the art-style reference (line quality, coloring, texture, proportions style). Do not draw the bear. Draw Songi, an original girl character about 8 years old: short dark-brown bob hair, cream knitted pointed hood-hat with a small pompom, mustard-beige duffle coat, muted brick-red scarf, brown boots, black dot eyes, rosy cheeks, about 3 heads tall. Standing facing the viewer, full body, one hand waving, cheerful kind expression. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## C06 — 하양이 (완성 눈사람)

- **사용 화면:** S3·S11 완성·S13
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = C01 — 스타일 기준만
- **저장 이름:** `assets/img/C06.png`
- **통과 기준:** 눈사람 하나만 / 양동이 모자·당근 코·빨간 목도리 / 투명 배경(흰 눈이 배경과 섞여 사라지지 않게 옅은 라벤더 음영)

```
Use attached image 1 only as the art-style reference. Do not draw the bear. Draw Hayangi, an original snowman character: two stacked round snowballs (large bottom, smaller head), small dusty gray-blue tin bucket worn as a hat, small carrot nose, black coal-dot eyes and a gentle dotted smile, two thin brown twig arms, muted brick-red knitted scarf. Front view, full body, twig arms raised a little as if saying hello, friendly face. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## C07 — 꽥꽥 형제 (아기오리 2마리)

- **사용 화면:** 반응 효과, S7
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = C01 — 스타일 기준만
- **저장 이름:** `assets/img/C07.png`
- **통과 기준:** 오리 2마리만 / 모자 색이 서로 다름

```
Use attached image 1 only as the art-style reference. Do not draw the bear. Draw two original baby ducklings standing side by side: soft butter-yellow fluffy down, small orange bills and feet, black dot eyes, rosy cheeks; the left one wears a tiny brick-red knitted hat, the right one wears a tiny cream knitted hat. Both look happy, front view, full body. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## B01 — 표지: 눈 내리는 숲속 마을

- **사용 화면:** S1 표지
- **규격:** 1536x1024 → 1920×1080(16:9)으로 잘라 씀
- **첨부 순서:** 이미지 1 = C03 / 이미지 2 = C05 / 이미지 3 = C06 (모두 승인본)
- **저장 이름:** `assets/img/B01.png`
- **통과 기준:** 왼쪽 위가 비어 제목을 얹을 수 있음 / 캐릭터 3명이 승인본과 같음 / 글자 없음

```
A cozy picture-book cover scene: a small snowy forest village at blue-lavender dusk, snow-covered pine trees, two or three little cottages with warm glowing windows, gentle falling snowflakes. In the lower right third, small characters standing together on the snow: the bear from image 1 in his winter clothes, the girl from image 2, and the snowman from image 3 — keep their designs exactly as in the attached images. Keep the upper-left 55% of the image as soft open sky with very little detail, reserved for a title that will be added later by code. Wide landscape composition for a 16:9 slide: keep the top 8% and bottom 8% free of important content because the image will be cropped from 3:2 to 16:9. Full-bleed illustration, no frame, no border, no white margin. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## B02 — 창가 장면 (잠옷 포근이)

- **사용 화면:** S4 동화
- **규격:** 1536x1024 → 16:9
- **첨부 순서:** 이미지 1 = C01
- **저장 이름:** `assets/img/B02.png`
- **통과 기준:** C01과 같은 곰 / 창밖 눈이 잘 보임 / 위아래 8% 잘려도 곰 머리가 남음

```
Interior picture-book scene in the early morning: a cozy small bedroom with a large wooden-framed window on the right half, through which the first snowfall of winter is visible over pine trees. The bear from image 1 (same face, fur and proportions) wears soft pastel-pink pajamas with a cream polka-dot pattern instead of the t-shirt, standing on a small wooden stool, both paws and nose pressed against the window glass, looking outside in wonder. Warm morning light, quilt bed on the left. Wide landscape composition for a 16:9 slide: keep the top 8% and bottom 8% free of important content because the image will be cropped from 3:2 to 16:9. Full-bleed illustration, no frame, no border, no white margin. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## B04 — 아늑한 방 (빈 무대)

- **사용 화면:** S8·S13·S14 배경
- **규격:** 1536x1024 → 16:9
- **첨부 순서:** 이미지 1 = C01 — 스타일 기준만
- **저장 이름:** `assets/img/B04.png`
- **통과 기준:** 가운데가 비어 있음 / 캐릭터·음식 없음

```
Use attached image 1 only as the art-style reference; do not draw any character. A warm cozy living room at evening: a small brick fireplace with a soft glowing fire on the left, a window on the right showing gentle snowfall outside, a round woven rug on a wooden floor, a few cushions, string lights. The center of the room is open floor with a low empty round wooden table in the lower center, leaving clear space for characters to be placed by code. No characters, no animals, no food, no cups. Wide landscape composition for a 16:9 slide: keep the top 8% and bottom 8% free of important content because the image will be cropped from 3:2 to 16:9. Full-bleed illustration, no frame, no border, no white margin. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I02 — 목도리

- **사용 화면:** S6·S9·S12, 활동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I02.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a long knitted muted brick-red scarf with cream stripes and tassel fringe, softly folded in a loose S shape. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I03 — 털모자

- **사용 화면:** S9·S12, 활동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I03.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a knitted winter beanie in cream and muted brick-red stripes with a fluffy pompom on top. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I04 — 패딩

- **사용 화면:** S9·S12, 활동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I04.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a child-size dusty-blue hooded puffer jacket with a cream fleece-lined hood, front view, zipped. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I05 — 부츠

- **사용 화면:** S9·S12, 활동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I05.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a pair of brown winter boots with cream fleece lining showing at the top, side by side. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I06 — 반팔 티셔츠 (여름 오답)

- **사용 화면:** S9, 활동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I06.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a butter-yellow short-sleeve summer t-shirt, front view, flat. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I07 — 샌들 (여름 오답)

- **사용 화면:** S9, 활동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I07.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a pair of light sky-blue summer strap sandals. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I08 — 밀짚모자 (여름 오답)

- **사용 화면:** S9
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I08.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a straw sun hat with a wide brim and a light blue ribbon band. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I09 — 붕어빵

- **사용 화면:** S8·S10·S12, 활동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I09.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: two Korean fish-shaped pastries (bungeoppang), golden brown, one broken in half showing sweet red bean filling, no paper bag, no text. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I10 — 군고구마

- **사용 화면:** S10, 활동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I10.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: two roasted sweet potatoes with dark purple-brown skin, one split open showing steaming golden yellow flesh (no steam lines), no bag, no text. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I11 — 썰매

- **사용 화면:** S10
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I11.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a small wooden sled with curved muted brick-red runners and a rope handle, three-quarter view. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I12 — 코코아

- **사용 화면:** S8·S10, 활동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I12.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a cream ceramic mug with a red heart pattern filled with hot cocoa topped with small marshmallows, no steam (steam is added by code). Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I13 — 수박 (여름)

- **사용 화면:** S10
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I13.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a fresh triangular slice of watermelon with green rind and black seeds. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I14 — 부채 (여름)

- **사용 화면:** S10, 활동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I14.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a round paper hand fan with a wooden handle and a simple pastel wave pattern, no text. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I15 — 큰 눈덩이

- **사용 화면:** S11 눈사람 몸통
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = C06 (승인본) — 스타일·눈 표현 기준 / 이미지 2 = I01 — 물건 스타일 기준
- **저장 이름:** `assets/img/I15.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: one large perfectly round snowball, soft lavender-blue shading on the lower side so it reads as white on a white background, front view, no face. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I16 — 작은 눈덩이

- **사용 화면:** S11 눈사람 머리
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = C06 (승인본) — 스타일·눈 표현 기준 / 이미지 2 = I01 — 물건 스타일 기준
- **저장 이름:** `assets/img/I16.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: one smaller round snowball, same style and shading as a large snowman body snowball, front view, no face, no hat. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I17 — 당근 코

- **사용 화면:** S11
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I17.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: one small carrot pointing to the right, orange with tiny green top, side view. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I18 — 나뭇가지 팔

- **사용 화면:** S11 (코드로 좌우 반전)
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I18.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: one thin brown twig branch pointing diagonally up to the right, with three small twig fingers at the end. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I19 — 양동이 모자

- **사용 화면:** S11
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I19.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a small dusty gray-blue tin bucket, upside down, slightly tilted, to be used as a snowman hat. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I20 — 겨울옷 바구니

- **사용 화면:** S6
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I20.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: an empty woven wicker basket with a rounded handle, front view, a cream checked cloth folded over the rim. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I21 — 호빵

- **사용 화면:** 활동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I21.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: two round white steamed buns (Korean hoppang), soft and puffy, one torn open showing sweet red bean filling, no plate, no text. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I22 — 선물 상자

- **사용 화면:** S15, 활동지 3쪽 (다용 스티커)
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I22.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a small square present box wrapped in muted brick-red paper with a cream ribbon and bow. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I23 — 귤

- **사용 화면:** S13 겨울 음식, S17 낱말
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I23.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: three Korean mandarin oranges (gyul), bright soft orange with small green leaves, one partly peeled showing segments. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I24 — 팥죽

- **사용 화면:** S13 겨울 음식, S15 동지
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I24.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a cream ceramic bowl of Korean red bean porridge (patjuk), deep reddish-brown porridge with a few small round white rice-cake balls on top, wooden spoon beside, no steam. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I25 — 김장 김치

- **사용 화면:** S13 겨울 음식
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I25.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a large shallow ceramic bowl of freshly made Korean napa cabbage kimchi, red pepper seasoning, whole folded cabbage leaves, appetizing and simple. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## I26 — 크리스마스 트리

- **사용 화면:** S15 크리스마스, S17·S18
- **규격:** 1024x1024, 투명 배경
- **첨부 순서:** 이미지 1 = I01 (승인본) — 물건 스타일 기준
- **저장 이름:** `assets/img/I26.png`
- **통과 기준:** 물건 하나만 / 작게 줄여도 무엇인지 알아봄 / 투명 배경 / 글자 없음

```
Use attached image 1 only as the style reference for object illustrations (same line, coloring, texture and level of detail); do not redraw that object. Illustrate a single object: a small decorated Christmas pine tree with a gold star on top, muted red and cream ornaments, soft string lights, a wooden pot base, no gifts. Simple, clear silhouette that is easy to recognize at small size, centered. Single isolated subject, entire subject fully visible with generous empty margin on all sides, transparent background with a real alpha channel, no ground, no cast shadow, no background scenery, no frame or border. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## A01 — 눈사람 만들기

- **사용 화면:** 활동지 문항 8 카드
- **규격:** 1536x1024 → 16:9
- **첨부 순서:** 이미지 1 = C03 / 이미지 2 = C05 (승인본)
- **저장 이름:** `assets/img/A01.png`
- **통과 기준:** 캐릭터가 승인본과 같음 / 활동이 한눈에 보임 / 흑백 인쇄해도 구분됨

```
A small picture-book vignette scene: the bear rolling and stacking snowballs to build a snowman together with the girl. The bear is exactly the bear from image 1 in his winter clothes, the girl is exactly the girl from image 2 — keep faces, colors and outfits the same. Simple soft snowy background with a pale cream-white sky and a few pine trees, low detail so it reads clearly when printed small. Characters centered with space above their heads. Wide landscape composition for a 16:9 slide: keep the top 8% and bottom 8% free of important content because the image will be cropped from 3:2 to 16:9. Full-bleed illustration, no frame, no border, no white margin. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## A02 — 썰매 타기

- **사용 화면:** 활동지 문항 8 카드
- **규격:** 1536x1024 → 16:9
- **첨부 순서:** 이미지 1 = C03 / 이미지 2 = C05 (승인본)
- **저장 이름:** `assets/img/A02.png`
- **통과 기준:** 캐릭터가 승인본과 같음 / 활동이 한눈에 보임 / 흑백 인쇄해도 구분됨

```
A small picture-book vignette scene: the bear and the girl riding a small wooden sled down a gentle snowy slope, happy. The bear is exactly the bear from image 1 in his winter clothes, the girl is exactly the girl from image 2 — keep faces, colors and outfits the same. Simple soft snowy background with a pale cream-white sky and a few pine trees, low detail so it reads clearly when printed small. Characters centered with space above their heads. Wide landscape composition for a 16:9 slide: keep the top 8% and bottom 8% free of important content because the image will be cropped from 3:2 to 16:9. Full-bleed illustration, no frame, no border, no white margin. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## A03 — 눈싸움

- **사용 화면:** 활동지 문항 8 카드
- **규격:** 1536x1024 → 16:9
- **첨부 순서:** 이미지 1 = C03 / 이미지 2 = C05 (승인본)
- **저장 이름:** `assets/img/A03.png`
- **통과 기준:** 캐릭터가 승인본과 같음 / 활동이 한눈에 보임 / 흑백 인쇄해도 구분됨

```
A small picture-book vignette scene: the bear and the girl having a gentle playful snowball fight, laughing, soft snowballs in the air. The bear is exactly the bear from image 1 in his winter clothes, the girl is exactly the girl from image 2 — keep faces, colors and outfits the same. Simple soft snowy background with a pale cream-white sky and a few pine trees, low detail so it reads clearly when printed small. Characters centered with space above their heads. Wide landscape composition for a 16:9 slide: keep the top 8% and bottom 8% free of important content because the image will be cropped from 3:2 to 16:9. Full-bleed illustration, no frame, no border, no white margin. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## A04 — 빙판길 조심히 걷기

- **사용 화면:** S16 안전 퀴즈
- **규격:** 1536x1024 → 16:9
- **첨부 순서:** 이미지 1 = C03 (승인본)
- **저장 이름:** `assets/img/A04.png`
- **통과 기준:** 캐릭터가 승인본과 같음 / 활동이 한눈에 보임 / 흑백 인쇄해도 구분됨

```
A small picture-book vignette scene: the bear in his winter clothes walking carefully with small steps on an icy sidewalk, arms out for balance, hands out of pockets, a few shiny ice patches on the path. The bear is exactly the bear from image 1 in his winter clothes — keep faces, colors and outfits the same. Simple soft snowy background with a pale cream-white sky and a few pine trees, low detail so it reads clearly when printed small. Characters centered with space above their heads. Wide landscape composition for a 16:9 slide: keep the top 8% and bottom 8% free of important content because the image will be cropped from 3:2 to 16:9. Full-bleed illustration, no frame, no border, no white margin. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## A05 — 손 씻기

- **사용 화면:** S16 안전 퀴즈
- **규격:** 1536x1024 → 16:9
- **첨부 순서:** 이미지 1 = C03 (승인본)
- **저장 이름:** `assets/img/A05.png`
- **통과 기준:** 캐릭터가 승인본과 같음 / 활동이 한눈에 보임 / 흑백 인쇄해도 구분됨

```
A small picture-book vignette scene: the bear in his winter clothes, mittens taken off and placed beside the sink, washing his paws with soap bubbles at a small bathroom sink, warm indoor light. The bear is exactly the bear from image 1 in his winter clothes — keep faces, colors and outfits the same. Simple warm indoor background, low detail so it reads clearly when printed small. Characters centered with space above their heads. Wide landscape composition for a 16:9 slide: keep the top 8% and bottom 8% free of important content because the image will be cropped from 3:2 to 16:9. Full-bleed illustration, no frame, no border, no white margin. Style: warm pastel children's picture-book illustration, soft colored-pencil and watercolor texture, gentle sketchy pencil outlines, cozy calm mood. Palette: creamy white snow, soft lavender-blue shadows, honey brown, strawberry-milk pink, muted brick-red accents, dusty navy-lavender sky. Low contrast, no neon colors, no 3D render, no photorealism, no harsh black outlines. Cute but not babyish, suitable for elementary and middle school students. Absolutely no text, letters, numbers, signature or watermark anywhere in the image.
```

## L01 — 스노우볼 색칠 도안

- **사용 화면:** 활동지 5쪽
- **규격:** 1024x1024, 흰 배경
- **첨부 순서:** 이미지 1 = C03 / 이미지 2 = C06 (승인본) — 생김새 기준
- **저장 이름:** `assets/img/L01.png`
- **통과 기준:** 가운데 동그라미가 완전히 비어 있음 / 리본이 비어 있음 / 선만 있고 색·회색 없음 / 글자 없음

```
Black-and-white coloring page line art. A big snow globe in the center whose glass ball contains one large EMPTY plain white circle (about 45% of the image width) for a photo to be pasted later — nothing drawn inside that circle. On the left, the bear from image 1 in his winter clothes, and on the right, the snowman from image 2, both hugging the snow globe from the sides. Under the globe, a wide EMPTY ribbon banner with no text. Around them: a few snowflakes, small pine trees, a gift box, snowy ground. Clean, smooth, medium-thick black outlines only, closed shapes that are easy for students to color, no shading, no gray, no color fill, pure white background, no frame, no text, no letters, no numbers.
```
