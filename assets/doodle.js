/* 작은예수 낙서 그림 — 펜 선(끊김) + 어긋난 색칠. 모두 직접 그린 SVG */
(function (root) {
  const INK = '#1B1B1D';
  const line = (d, w, x) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w || 2.1}" stroke-linecap="round" stroke-linejoin="round" ${x || ''}/>`;
  const pen = (d, w) => line(d, w, 'stroke-dasharray="58 5 34 4.500 80 5"');
  const fill = (d, c, dx, dy) => `<path d="${d}" fill="${c}" transform="translate(${dx == null ? 2.5 : dx} ${dy == null ? 2 : dy})"/>`;
  const both = (d, c, dx, dy) => fill(d, c, dx, dy) + pen(d);

  const HEAD = 'M-25 1C-26-17-13-25 1-25C16-25 26-15 25 1C24 16 14 23 0 23C-14 23-24 15-25 1Z';
  // 머리: back(얼굴 뒤) + front(얼굴 앞)
  const HAIR = {
    bowl: { f: 'M-27-1C-30-24-15-34 2-33C20-33 30-21 27-1C22-5 21-9 20-12C6-8-8-8-20-12C-21-7-23-3-27-1Z', l: 'M-9-30C-12-23-12-17-11-11M4-32C3-24 3-17 4-10M15-28C16-22 15-17 14-12' },
    short: { f: 'M-26 0C-31-14-24-22-27-27C-20-27-18-31-12-35C-9-31-3-34 3-37C6-32 13-34 19-30C20-25 30-22 26 0C22-6 22-11 17-15C8-10 0-17-6-13C-12-9-18-14-21-9C-22-5-24-2-26 0Z', l: 'M-4-34C-7-28-6-22-5-18M10-32C8-27 9-22 11-18' },
    side: { f: 'M-26 2C-32-20-17-34 3-33C22-32 30-18 26 2C23-3 23-8 20-13C8-10-4-14-9-22C-11-14-19-10-22-6C-23-3-24 0-26 2Z', l: 'M-9-22C-5-27 0-30 6-31M20-13C17-19 12-24 7-26' },
    bob: { b: 'M-26-4C-34 6-32 22-28 27C-18 31 20 31 29 26C33 18 33 4 26-6Z', f: 'M-26 6C-32-18-18-34 2-33C22-33 31-17 26 6C22 0 22-7 20-13C8-7-9-7-20-13C-22-6-22 0-26 6Z', l: 'M-7-30C-10-24-10-17-9-11M7-31C7-24 8-17 8-10' },
    pony: { b: 'M18-24C34-36 48-22 43-4C41 6 46 11 42 20C34 14 30 2 27-8Z', f: 'M-26 2C-31-20-17-34 3-33C22-32 30-18 25 0C22-4 21-9 17-15C6-12-8-10-19-15C-22-9-23-3-26 2Z', l: 'M20-24C25-28 27-24 24-19M33-24C39-18 37-8 36 2M-6-31C-9-25-10-19-9-13' },
    twin: { b: 'M-26-6C-44-10-46 10-40 24C-32 20-28 8-25 2ZM26-6C44-10 46 10 40 24C32 20 28 8 25 2Z', f: 'M-26 1C-31-20-16-34 1-33C20-33 31-18 26 1C22-4 21-10 18-16C10-14 4-20 1-27C-3-18-11-14-19-15C-22-9-22-3-26 1Z', l: 'M1-33L1-27M-38-2C-38 6-38 12-39 17M38-2C39 6 38 12 39 17' },
    long: { b: 'M-26-6C-37 8-29 20-36 38C-22 42-20 30-18 20L19 20C20 31 24 42 36 37C30 20 38 6 26-7Z', f: 'M-26 6C-32-18-17-34 2-33C21-33 31-17 26 6C22 0 23-7 18-16C8-16 0-20-4-26C-7-16-15-13-20-10C-23-5-22 1-26 6Z', l: 'M-29 12C-27 20-30 26-31 32M29 12C28 20 31 26 32 32' },
    curly: { b: 'M-25-10C-38-6-38 10-32 16C-38 24-26 32-20 24L20 24C27 32 38 24 32 16C39 8 37-6 25-10Z', f: 'M-25 0C-36-6-32-20-24-21C-24-33-10-36-5-31C1-38 14-37 17-29C28-30 35-14 26 0C21-2 22-9 17-13C11-8 5-15 0-12C-6-8-11-14-16-11C-22-9-21-2-25 0Z', l: 'M-15-27C-10-28-8-24-11-21M6-31C11-30 11-26 8-24M21-19C25-17 24-13 21-12' },
    cap: { f: 'M-25-9C-25-29-11-36 2-35C17-35 26-26 26-10L40-6C41-2 36 0 26-3C10-9-10-9-25-9Z', l: 'M-1-35C-2-27-2-18-1-10M26-10C15-13-10-14-25-9M-21-8C-23-4-23 0-25 3' }
  };
  const FACE = {
    smile: '<circle cx="-9" cy="1" r="1.900"/><circle cx="9" cy="1" r="1.900"/>' + line('M-9 9C-5 15 5 15 9 9', 2),
    laugh: line('M-13 1C-11-4-7-4-5 1M5 1C7-4 11-4 13 1', 2) + `<path d="M-8 8C-3 10 4 10 9 7C9 15 4 18 0 18C-5 18-8 14-8 8Z" fill="#fff" stroke="${INK}" stroke-width="1.900" stroke-linejoin="round"/>`,
    open: `<circle cx="-9" cy="0" r="1.900"/><circle cx="9" cy="0" r="1.900"/><path d="M-8 7C-2 9 4 9 9 6C10 14 5 18 0 18C-5 18-8 13-8 7Z" fill="#E9707A" stroke="${INK}" stroke-width="1.900" stroke-linejoin="round"/>`,
    calm: line('M-13 0C-11 4-7 4-5 0M5 0C7 4 11 4 13 0', 2) + line('M-5 11C-2 13 3 13 6 11', 2)
  };
  const GLASS = line('M-16 1a7 7 0 1 0 14 0a7 7 0 1 0-14 0M2 1a7 7 0 1 0 14 0a7 7 0 1 0-14 0M-2 0C-1-1 1-1 2 0', 1.7);
  // 옷: 몸통 y 25~80
  const TOP = 'M-15 27C-6 32 7 32 16 27L30 37L22 48L18 44L20 73C7 77-8 77-20 74L-17 44L-22 48L-30 38Z';
  const DRESS = 'M-15 27C-6 32 7 32 16 27L29 37L21 47L17 43C18 57 22 70 28 82C10 89-11 89-28 83C-22 69-18 57-17 44L-21 47L-29 38Z';
  const OUT = {
    tee: (a, b) => both(TOP, a) + both('M-20 73C-8 77 7 77 20 73L23 92C17 95 10 95 4 93L1 84L-3 93C-9 95-16 95-23 92Z', b, 2, 2),
    stripe: (a, b) => fill(TOP, a) + `<path d="M-16 50C-5 53 8 53 18 50M-17 59C-6 62 8 62 19 59M-18 68C-6 71 8 71 19 68" stroke="#fff" stroke-width="3.600" fill="none"/>` + pen(TOP) + both('M-20 73C-8 77 7 77 20 73L23 92C17 95 10 95 4 93L1 84L-3 93C-9 95-16 95-23 92Z', b, 2, 2),
    hood: (a, b) => both('M-17 26C-26 32-10 40 0 39C11 40 26 32 17 26Z', a, 1, 1) + both(TOP, a) + line('M-6 38L-7 48M6 38L7 47', 1.8) + line('M-12 72L-9 60C-3 58 5 58 10 60L13 72', 1.8) + both('M-19 74C-8 77 7 77 19 74L21 104L6 105L1 86L-4 105L-20 104Z', b, 2, 2),
    dress: (a) => fill(DRESS, a) + [[-9, 45], [6, 42], [-1, 55], [12, 58], [-14, 62], [3, 68], [-10, 76], [17, 74], [6, 80]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.100" fill="#fff"/>`).join('') + pen(DRESS),
    overall: (a, b) => both(TOP, b) + both('M-13 46L13 46L17 62C20 74 24 80 24 94L5 95L1 84L-3 95L-23 94C-23 80-19 74-17 62Z', a, 2, 2) + line('M-12 46L-13 30M12 46L13 30M-6 53L7 53L6 61C2 64-2 64-5 61Z', 1.9),
    uniform: (a, b) => fill(TOP, '#fff') + pen(TOP) + both('M-15 31L-3 44L0 48L4 44L16 31L18 73C7 77-8 77-18 74Z', a, 1.5, 1.5) + `<path d="M-3 43L4 43L5 58L1 63L-3 58Z" fill="${b}" stroke="${INK}" stroke-width="1.700" stroke-linejoin="round"/>` + both('M-18 74C-8 77 7 77 18 74L26 92C10 97-10 97-26 92Z', b, 2, 2) + line('M-9 78L-12 93M1 78L1 95M10 78L14 93', 1.6)
  };
  // 바지 교복
  OUT.uniformP = (a, b) => OUT.uniform(a, b).replace(/<path d="M-18 74C-8[\s\S]*$/, '') + both('M-19 74C-8 77 7 77 19 74L20 104L5 105L1 86L-4 105L-20 104Z', b, 2, 2);
  const hand = (x, y, r, m) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${m || 1} 1)"><path d="M-4 5C-8 2-9-1-7-3C-5-5-4-3-3-1C-6-7-6-11-3-11C-1-11-1-7 0-4C-1-10 0-14 2-13C5-12 3-8 3-4C5-8 8-10 9-8C10-5 7-2 6 1C6 5 1 8-4 5Z" fill="#FFF3EA" stroke="${INK}" stroke-width="1.800" stroke-linejoin="round"/></g>`;
  const ARM = {
    up: line('M-26 41C-36 34-41 24-44 11') + hand(-46, 6, -14) + line('M26 41C37 34 42 22 44 8') + hand(46, 3, 12, -1),
    wave: line('M-26 42C-34 52-37 60-38 69') + hand(-39, 74, 196, -1) + line('M26 41C39 38 45 26 46 13') + hand(48, 8, 14, -1),
    down: line('M-26 42C-33 52-37 60-39 70') + hand(-40, 75, 196, -1) + line('M26 42C34 52 37 60 39 69') + hand(40, 74, 164),
    pray: line('M-26 42C-30 54-16 56-5 50M26 42C31 54 17 56 6 50') + `<path d="M-5 52C-6 44-2 38 1 35C4 38 7 44 6 52C3 56-2 56-5 52Z" fill="#FFF3EA" stroke="${INK}" stroke-width="1.800"/>` + line('M1 36L1 52', 1.5)
  };
  const shoe = (x, y, r, c, m) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${m || 1} 1)">${both('M-5-4C-1-6 4-4 9 0C14 3 13 8 7 8C1 9-6 9-8 6C-9 2-8-2-5-4Z', c, 1.500, 1)}</g>`;
  const LEG = {
    stand: (y, c) => line(`M-11 ${y}C-12 ${y + 12}-12 ${y + 18}-12 122M11 ${y}C12 ${y + 12} 12 ${y + 18} 12 122`) + shoe(-14, 124, 0, c, -1) + shoe(14, 124, 0, c),
    jump: (y, c) => line(`M-11 ${y}C-17 ${y + 12}-24 ${y + 18}-32 ${y + 20}M12 ${y}C16 ${y + 12} 19 ${y + 19} 21 ${y + 31}`) + shoe(-37, y + 21, 28, c, -1) + shoe(24, y + 34, 24, c),
    run: (y, c) => line(`M-11 ${y}C-14 ${y + 14}-16 ${y + 22}-20 ${y + 30}M12 ${y}C24 ${y + 8} 32 ${y + 10} 38 ${y + 2}`) + shoe(-23, y + 32, -8, c, -1) + shoe(42, y - 2, -62, c)
  };
  const SKIN = ['#FFE6D3', '#FBDCC4', '#F6D2B6'];
  function kid(o) {
    const h = HAIR[o.hair], hc = o.hc || '#3A3230', y = (o.out === 'dress') ? 86 : (o.out === 'hood' || o.out === 'uniformP' ? 104 : 93);
    const legs = o.legs === 'stand' || !o.legs ? LEG.stand(y, o.shoe || '#5B6B9A') : LEG[o.legs](y, o.shoe || '#5B6B9A');
    const cap = o.hair === 'cap';
    return `<g class="kid" transform="translate(${o.x || 0} ${o.y || 0}) scale(${o.s || 1}) rotate(${o.r || 0})">`
      + legs + `<g class="arms">${o.arms === 'pray' ? '' : ARM[o.arms || 'up']}</g>` + line('M-4 22L-5 30M5 22L5 30') + OUT[o.out](o.a, o.b) + (o.arms === 'pray' ? ARM.pray : '')
      + head(o) + '</g>';
  }
  function head(o) {
    const h = HAIR[o.hair], hc = o.hc || '#3A3230', sk = SKIN[(o.skin || 0) % 3];
    const ears = `<path d="M-24-1C-31-4-33 6-26 8M25-1C32-4 33 6 26 8" fill="${sk}" stroke="${INK}" stroke-width="2"/>`;
    return `<g class="head">` + (h.b ? both(h.b, hc, 2, 1.5) : '') + ears + fill(HEAD, sk, 1, 1) + pen(HEAD)
      + `<g fill="${INK}">${FACE[o.face || 'smile']}</g>` + (o.glass ? GLASS : '') + `<ellipse cx="-16" cy="9" rx="4" ry="2.400" fill="#F59C8C" opacity=".5"/><ellipse cx="16" cy="9" rx="4" ry="2.400" fill="#F59C8C" opacity=".5"/>`
      + both(h.f, o.hair === 'cap' ? (o.capc || '#4E8FC7') : hc, 1.5, 1.2) + `<path d="${h.l}" fill="none" stroke="${o.hair === 'cap' ? INK : '#fff'}" stroke-opacity="${o.hair === 'cap' ? 1 : .55}" stroke-width="1.700" stroke-linecap="round"/>` + '</g>';
  }
  const cloud = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${fill('M-44 12C-62 12-60-8-44-8C-44-28-16-32-8-18C2-32 28-26 28-8C46-12 56 12 36 14C20 18-26 18-44 12Z', c || '#B9E3D8', 5, 5)}${pen('M-44 12C-62 12-60-8-44-8C-44-28-16-32-8-18C2-32 28-26 28-8C46-12 56 12 36 14M28-8C20-9 15-3 20 2M-30 16C-12 18 6 18 22 16')}</g>`;
  const sun = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="2" cy="2" r="17" fill="#FBCB4C"/>${pen('M-17 1C-18-12-7-18 1-17C12-17 18-8 17 2C16 13 7 18-1 17C-11 16-17 9-17 1Z')}${line('M0-26L1-35M18-19L25-26M27-1L37 0M20 18L27 24M1 27L0 37M-18 19L-25 26M-27 1L-37 2M-19-19L-26-25')}</g>`;
  const birds = (x, y) => `<g transform="translate(${x} ${y})">${line('M0 0C3-5 7-4 8 0C10-5 14-5 17-1M26 14C29 9 33 10 34 14C36 9 40 9 43 13M-14 20C-11 16-8 17-7 20C-5 16-2 16 1 19', 1.7)}</g>`;
  // 붓으로 쓱쓱 칠한 풀밭
  const grass = (w, y) => { let d = `M-14 ${y + 16}`; for (let x = 40; x < w + 60; x += 74) d += `L${x + 18} ${y}L${x - 14} ${y + 24}`;
    return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#C9DF8E" stroke-width="21"/><path d="M18 ${y + 18}L78 ${y + 5}M${w * .52} ${y + 22}L${w * .74} ${y + 8}" stroke="#B4D06F" stroke-width="9"/></g>${line(`M4 ${y + 2}C26 ${y - 7} 46 ${y - 10} 66 ${y - 11}M${w - 74} ${y - 10}C${w - 48} ${y - 8} ${w - 26} ${y - 2} ${w - 4} ${y + 7}`)}`; };
  // 교회: 왼쪽 종탑 + 오른쪽 예배당 (직접 구성)
  function church(x, y, s) { const pen = (d, w) => line(d, w, 'stroke-dasharray="150 6 96 5"');
    const win = (cx, cy, k) => `<g transform="translate(${cx} ${cy}) scale(${k || 1})">${fill('M-9 20L-9-6C-8-15 8-15 9-6L9 20Z', '#CFE0F7', 2, 1)}${pen('M-9 20L-9-6C-8-15 8-15 9-6L10 20L-10 21M0-13L0 20M-8 3L9 3', 1.8)}</g>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">`
      + fill('M-20 140L-18 42L64-8L150 40L152 140Z', '#F2EBD9', 4, 2) + `<path d="M0 66L48 58M84 40L132 54M92 104L138 100" stroke="#E3D7BA" stroke-width="13" stroke-linecap="round"/>`
      + fill('M-78 140L-76-24L-22-24L-20 140Z', '#F2EBD9', 3, 2) + `<path d="M-64 30L-40 26M-62 96L-38 100" stroke="#E3D7BA" stroke-width="12" stroke-linecap="round"/>`
      + pen('M-76 140L-75-22M-20 140L-21-20M150 140L149 44M-19 50L-19 44')
      + fill('M-90-20L-49-84L-8-20Z', '#E98A6D', 3, 2) + pen('M-92-18L-49-86L-6-19M-84-17L-16-17')
      + fill('M-32 48L64-22L166 48L156 58L64-4L-22 58Z', '#E98A6D', 3, 2) + pen('M-24 58L64-5L158 57M-20 40L64-22L168 46')
      + line('M-49-86L-49-122M-62-108L-36-109', 3.2)
      + `<path d="M-60 12C-60-6-38-6-38 12L-36 16L-62 16Z" fill="#FBCB4C" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` + line('M-49-6L-49-2M-51 17C-51 21-47 21-47 17', 2)
      + win(-49, 62) + win(14, 84) + win(116, 84)
      + `<circle cx="65" cy="33" r="11" fill="#CFE0F7"/>` + pen('M53 33C53 18 77 18 77 33C77 48 53 47 53 33M65 22L65 44M54 33L76 33', 1.8)
      + fill('M48 140L48 88C50 70 80 70 82 88L82 140Z', '#A9785A', 2, 1) + pen('M47 140L47 88C50 69 80 69 83 88L83 140M65 75L65 140') + `<circle cx="60" cy="110" r="1.800" fill="${INK}"/><circle cx="70" cy="110" r="1.800" fill="${INK}"/>` + '</g>';
  }
  const LOOK = [
    { hair: 'short', out: 'stripe', a: '#8E7CC3', b: '#4B5B8C', face: 'open', shoe: '#A2553F' },
    { hair: 'pony', out: 'dress', a: '#F06A93', b: '#fff', face: 'laugh', shoe: '#5B6B9A' },
    { hair: 'bowl', out: 'hood', a: '#F4B942', b: '#5C7A8A', face: 'smile', glass: 1, shoe: '#555' },
    { hair: 'bob', out: 'overall', a: '#EE8345', b: '#B9E3D8', face: 'smile', shoe: '#4B5B8C' },
    { hair: 'cap', out: 'tee', a: '#7DBE8C', b: '#6A5A4C', face: 'laugh', shoe: '#D0574B', capc: '#4E8FC7' },
    { hair: 'long', hc: '#5A3D2E', out: 'uniform', a: '#7FB6D9', b: '#D9564C', face: 'open', shoe: '#444' },
    { hair: 'side', out: 'uniformP', a: '#6FA98B', b: '#39507A', face: 'smile', shoe: '#444' },
    { hair: 'curly', hc: '#4A342B', out: 'stripe', a: '#F0865E', b: '#5A7FB0', face: 'laugh', shoe: '#6B5B4B' },
    { hair: 'twin', out: 'dress', a: '#7CC4B4', b: '#fff', face: 'smile', shoe: '#D9564C' }
  ];
  const wob = '<filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.200"/></filter>';
  root.Doodle = {  kid, head, cloud, sun, birds, grass, church, LOOK, line, pen, fill, both, wob, INK };
})(typeof window === 'undefined' ? globalThis : window);

/* ---------- 사이트에서 쓰는 부분: 학생 캐릭터, 얼굴 그림, 메뉴 그림 ----------
   Doodle.look(이름)            학생마다 정해진 머리·옷 (ms-data.js 명단 순서대로 나눠서 같은 반에서 겹치지 않게)
   Doodle.yard(칸, 목록, 이전)   목록 [{name, on}] — 출석하면 색이 칠해지고 손을 든다
   RunFaces.by / url            사진 없는 학생의 얼굴 (img src)
   RunIcons.svg(이름, 크기)      메뉴 그림 */
(function () {
  var D = window.Doodle, INK = D.INK;
  var BOY = ['short', 'bowl', 'side', 'curly', 'cap'], GIRL = ['pony', 'bob', 'long', 'twin', 'curly'];
  var HC = ['#3A3230', '#5A3D2E', '#2E2A2B'], FACE = ['open', 'laugh', 'smile'], CAP = ['#4E8FC7', '#D9564C', '#6FA98B'];
  var OUT_B = [['stripe', '#8E7CC3', '#4B5B8C'], ['hood', '#F4B942', '#5C7A8A'], ['tee', '#7DBE8C', '#6A5A4C'], ['uniformP', '#7FB6D9', '#39507A'], ['stripe', '#F0865E', '#5A7FB0'], ['hood', '#E9707A', '#4B5B8C'], ['tee', '#7FB6D9', '#5C6B52']];
  var OUT_G = [['dress', '#F06A93', '#fff'], ['overall', '#EE8345', '#B9E3D8'], ['uniform', '#7FB6D9', '#D9564C'], ['dress', '#7CC4B4', '#fff'], ['hood', '#A897D6', '#5C7A8A'], ['stripe', '#F4B942', '#4B5B8C'], ['overall', '#5A7FB0', '#F9D9DF']];
  var SHOE = ['#A2553F', '#5B6B9A', '#555', '#D0574B'], BG = ['#DDF1EA', '#FDEBC4', '#FBDDE5', '#E6E0F4', '#DCEAF6', '#E9F3CF'];
  var looks = null;
  function make(i, girl) {
    var o = (girl ? OUT_G : OUT_B)[i % 7], hair = (girl ? GIRL : BOY)[i % 5];
    return { hair: hair, hc: HC[Math.floor(i / 5) % 3], capc: CAP[Math.floor(i / 5) % 3], out: o[0], a: o[1], b: o[2], face: FACE[(i + Math.floor(i / 3)) % 3], glass: i % 6 === 2 && hair !== 'cap', skin: Math.floor(i / 2) % 3, shoe: SHOE[i % 4], bg: BG[(i + Math.floor(i / 6)) % 6] };
  }
  function look(name, gender) {
    if (!looks) {
      looks = {}; var n = { f: 0, m: 0 };
      var list = window.MS ? MS.ALL_STUDENTS : (typeof MS !== 'undefined' ? MS.ALL_STUDENTS : []);
      list.forEach(function (s) { var g = s.gender === '여' ? 'f' : 'm'; looks[s.name] = make(n[g]++, g === 'f'); });
    }
    if (looks[name]) return looks[name];
    var v = 0; String(name || '').split('').forEach(function (c) { v = (v * 31 + c.charCodeAt(0)) >>> 0; });
    return make(v % 105, gender === '여');
  }
  var ghost = function (o) { return D.kid(o).replace(/fill="(?!none|#1B1B1D)[^"]+"/g, 'fill="#fff"').replace(/#1B1B1D/g, '#B9BABD').replace(/stroke="#fff"/g, 'stroke="none"'); };
  var ARMS = ['up', 'up', 'wave', 'up', 'wave'], LEGS = ['run', 'jump', 'stand', 'jump', 'run'];
  function yard(el, list, opt) {
    opt = opt || {}; var n = list.length, W = Math.max(358, n * 71.6), H = opt.grass ? 122 : 100, s = opt.grass ? .66 : .56, was = el._on || {}, now = {}, all = n > 0 && list.every(function (k) { return k.on; }) && Object.keys(was).length < n; // 모두 온 순간 차례로 뛴다
    var body = list.map(function (k, i) {
      var x = (i + .5) * W / n, o = Object.assign({}, look(k.name, k.gender), { x: 0, y: 0, s: s });
      if (k.on) { now[k.name] = 1; o.arms = ARMS[i % 5]; o.legs = LEGS[i % 5]; } else { o.arms = 'down'; o.legs = 'stand'; o.face = 'calm'; }
      return '<g transform="translate(' + x.toFixed(1) + ' ' + (opt.grass ? 27 : 23) + ')"><g data-kid' + (all ? ' class="ms-cheer" style="animation-delay:' + (i * .11).toFixed(2) + 's"' : k.on && el._on && !was[k.name] ? ' class="ms-pop"' : '') + '>' + (k.on ? D.kid(o) : ghost(o)) + '</g></g>';
    }).join('');
    el.innerHTML = '<svg class="ms-yard" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + n + '명 중 ' + Object.keys(now).length + '명 출석"><defs>' + D.wob + '</defs><g filter="url(#wob)">' + (opt.grass ? D.grass(W, 92) : '') + body + '</g></svg>';
    el._on = now;
    el.onclick = function (e) { var g = e.target.closest && e.target.closest('[data-kid]'); if (!g) return; g.removeAttribute('style'); g.setAttribute('class', ''); g.getBoundingClientRect(); g.setAttribute('class', 'ms-pop'); }; // 누르면 폴짝
  }
  D.look = look; D.yard = yard;

  var cache = {};
  function face(name, gender) {
    if (cache[name]) return cache[name];
    var o = look(name, gender);
    return (cache[name] = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-44 -45 88 88"><rect x="-44" y="-45" width="88" height="88" fill="' + o.bg + '"/><g transform="translate(0 3) scale(1.02)">' + D.head(o) + '</g></svg>').replace(/'/g, '%27'));
  }
  window.RunFaces = { by: face, url: function (name, roster) { var r = (roster || []).find(function (x) { return x[0] === name; }); return face(name, r && r[1]); } };

  var l = D.line, b = function (d, c, x, y) { return D.both(d, c, x, y).replace(/stroke-dasharray="[^"]+"/g, ''); }, f = D.fill;
  var Y = '#FBCB4C', M = '#B9E3D8', O = '#EE8345', P = '#F06A93', V = '#A897D6', B = '#7FB6D9', G = '#C9DF8E';
  var I = {
    watch: b('M9 9L37 8L38 38L8 38Z', M) + l('M14 23L21 31L34 14', 2.6),
    heart: b('M23 38C8 28 5 18 11 12C16 8 21 11 23 16C25 10 31 8 36 12C42 18 37 29 23 38Z', P),
    shoe: '<g transform="translate(21 25) scale(.62)">' + D.head(D.LOOK[1]).replace(/stroke-dasharray="[^"]+"/g, '') + '</g>',
    book: b('M23 13C18 8 11 8 5 9L5 36C12 35 18 35 23 39C28 35 34 35 41 36L41 9C35 8 28 8 23 13Z', Y) + l('M23 13L23 38M11 17L18 18M11 24L18 25M28 18L35 17M28 25L35 24', 1.8),
    flag: b('M23 5L38 17L38 40L8 40L8 17Z', '#F2EBD9') + l('M23 12L23 23M18 16L28 16', 2.4) + b('M18 40L18 31C18 26 28 26 28 31L28 40Z', O, 1, 0),
    whistle: b('M7 12L39 10L38 31L22 31L14 39L15 31L7 31Z', V) + l('M14 19L31 18M14 25L25 25', 1.8),
    cup: b('M12 15L34 15L31 41L15 41Z', O) + l('M10 15L36 15M22 15L26 4L32 4M14 26L32 26', 2),
    oval: b('M8 39L8 26L15 26L15 39Z', G) + b('M19 39L19 17L26 17L26 39Z', Y) + b('M30 39L30 8L37 8L37 39Z', P) + l('M4 40L42 40'),
    camera: b('M5 14L14 14L17 8L29 8L32 14L41 14L41 37L5 37Z', B) + '<circle cx="23" cy="25" r="7.500" fill="#fff" stroke="' + INK + '" stroke-width="2.100"/>',
    map: b('M23 7L41 38L5 38Z', G) + l('M23 7L23 38M16 38L23 22L30 38'),
    table: b('M10 8L36 8L36 40L10 40Z', '#fff') + f('M14 14L31 14L31 19L14 19Z', Y, 0, 0) + l('M15 24L31 24M15 30L31 30M15 35L25 35', 1.8),
    podium: b('M10 18L36 18L33 40L13 40Z', '#C99A6B') + b('M7 12L39 12L37 19L9 19Z', '#E3BE93') + l('M23 23L23 34M19 27L27 27', 2.2),
    key: b('M8 23a9 9 0 1 0 18 0a9 9 0 1 0-18 0', Y) + l('M26 23L42 23L42 30M35 23L35 28', 2.4) + l('M15 23L16 23', 3)
  };
  window.RunIcons = { svg: function (k, s) { s = (s || 28) + 10; return '<svg class="run-ic" width="' + s + '" height="' + s + '" viewBox="0 0 46 46" aria-hidden="true">' + (I[k] || I.table) + '</svg>'; } };
})();
