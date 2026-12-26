# 만드는 법
1. `work/<편이름>/scene.js`와 `sound.py`를 쓴다. `examples/`에서 가장 비슷한 것을 읽고 짜임만 참고한다. 그림, 전개, 결말은 새로 만든다.
   - elevator-rope: 위험한 상상 실험, 숫자 세기, 확대 설명, 버튼판 구독
   - manhole: 모양 비교 실험, 갈고리에 걸린 구독 버튼
   - snack-bag-chat: 톡 대화 형식
2. `scene.js`는 `const DUR=초`와 `window.grab=t=>...`를 정의한다. `lib.js`(글자 상자 cap, 말풍선 bub, 이름표 tag, 화살표 arrow, 캐릭터 mascot, 이징 P/eo/io/bk/lp)와 `cta.js`(thumbUp, hangSub)는 자동으로 앞에 붙는다. `mood`는 ''(보통), 'o'(놀람), 'd'(웃음).
3. 소리는 `snd.py`의 S(길이, 씨앗값)로 직접 합성해 편 폴더의 `a.wav`로 저장한다. 편마다 박자와 음을 바꾼다.
4. `python3 maker/build.py <편 폴더> stills 0 1 2.5 ...` 로 `sheet.jpg`를 만들어 눈으로 본다. 글자가 많은 순간, 장면이 바뀌는 순간, 첫 화면과 끝 화면을 꼭 넣는다.
5. `python3 maker/build.py <편 폴더> render 이름-shorts.mp4` 로 완성한다.
6. `python3 maker/motion.py 완성본.mp4` 로 첫 2초 움직임을 잰다. 첫 2초 평균이 15%보다 낮으면 첫 장면을 다시 만든다. 화면 전체를 번쩍이는 방법으로 숫자만 올리지 않는다.
7. 첫 화면을 자막 없이 봐도 물건이 무엇인지 알 수 있는지 본다. 애매하면 이름을 크게 쓰고 특징을 더 그린다.
필요한 것: Playwright(chromium), ffmpeg, numpy, Noto Sans CJK KR 글꼴.

자리: 자막 y 260~560(1080x1920), 아래 380px과 오른쪽 150px에는 중요한 것을 두지 않는다.

# 썸네일
1. 편 폴더에 `thumb.js`를 쓴다(`examples/`의 snack-bag-chat, elevator-rope 참고). `python3 maker/thumb.py <편 폴더> thumbs/날짜-영어소재.jpg`
2. 글자는 `bigText`로 6자 안팎, 많아도 두 줄. 제목과 다른 말로 궁금하게 만든다. 영상에 없는 내용은 쓰지 않는다.
3. 장면은 하나만 크게: 물건 + 놀란 캐릭터. 위아래가 잘릴 수 있으니 중요한 것은 가운데 y 150~1770에 둔다.
4. 폭 150px로 줄여도 글자가 읽히는지 본다.
