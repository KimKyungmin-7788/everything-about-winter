# 인수인계 — 로컬 세션에서 이어서 하기

## 현재 상태 (브랜치 `claude/exciting-davinci-wkzybs`)
- 1차시 동적 슬라이드 19장 완성: `lesson/index.html` (배경 눈 효과 제거됨, 상호작용 때만 잠깐 내림)
- 2차시 활동지 가·나·다 PDF 완성: `worksheet/` (`python3 worksheet/build.py && node worksheet/render.js`로 재생성)
- 배포: https://everything-about-winter.vercel.app (Vercel 프로젝트 `everything-about-winter`, 프로덕션은 로그인 없이 공개)
- **이미지: 0장.** 모든 그림 자리는 점선 자리표시로 보임

## 다음 할 일: 이미지 (전역지침 — Codex CLI로만 생성)
1. `AGENTS.md`, `docs/prompts.md`, `docs/asset-log.md` 확인
2. 첫 검토 묶음 C01 → I01 → B03 순서로 생성. 카드의 프롬프트는 고치지 말고 그대로 사용
   ```bash
   codex exec --skip-git-repo-check -s workspace-write -C . "<C01 카드 프롬프트>. 생성한 이미지를 assets/img/C01.png로 복사해 줘."
   ```
   - 오래 걸리므로 백그라운드로 실행
   - 파일이 없으면 `~/.codex/generated_images/<세션ID>/`의 최신 파일을 옮김
   - B03은 승인된 C01을 `-i assets/img/C01.png`로 참조
3. 결과를 직접 열어 검수: 글자 없음, 테두리 없음, C·I는 실제 알파 (`AGENTS.md`의 PIL 검사)
4. 선생님 승인 후 나머지 40장 진행 (`docs/prompts.md` 제작 순서)
5. 이미지가 들어오면 슬라이드 확인, 활동지 재생성, 커밋·푸시, Vercel 재배포

## 참고
- 동화 녹음 파일: `lesson/audio/s04.mp3`~`s08.mp3` (7~11번 화면), 없으면 브라우저 TTS
- 클라우드 세션에서 Figma로 만든 시험 이미지는 지침 위반이라 저장소에 넣지 않음 (Figma 드래프트 "겨울 수업 이미지 에셋"에 남아 있음)
