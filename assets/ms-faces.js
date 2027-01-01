/* 선생님 얼굴 사진. 저장소(ms_faces)가 로그인한 선생님에게만 준다. 본인 카카오 프로필 사진을 본인 휴대폰에서 작게 줄여 올리고(카카오에서 사진을 바꾸면 옛 주소가 사라지므로),
   본인이 그림으로 바꾸면 저장한 사진도 지운다. 이 기기에는 저장하지 않는다. ms-auth.js 다음에 부른다 */
window.MsFaces = (function () {
  var F = {}, ME = null, ok = function (s) { return /^data:image\/jpeg;base64,[A-Za-z0-9+\/]+=*$/.test(s || ''); };
  function img(src) { return new Promise(function (yes, no) { var m = new Image(); m.crossOrigin = 'anonymous'; m.referrerPolicy = 'no-referrer'; m.onload = function () { yes(m); }; m.onerror = function () { no(new Error('image')); }; m.src = src; }); }
  async function small(u) {
    if (!/^https:\/\/[a-z0-9]+\.kakaocdn\.net\//.test(u)) throw new Error('host');
    var l = [u.replace('img_110x110', 'img_640x640'), u], m, e; l = l.concat(l.map(function (x) { return 'https://img1.kakaocdn.net/thumb/R640x640.q80/?fname=' + encodeURIComponent(x); }));
    for (var i = 0; i < l.length && !m; i++) try { m = await img(l[i]); } catch (x) { e = x; } if (!m) throw e;
    var a = Math.min(m.width, m.height), c = document.createElement('canvas'); c.width = c.height = 168; c.getContext('2d').drawImage(m, (m.width - a) / 2, (m.height - a) / 2, a, a, 0, 0, 168, 168); return c.toDataURL('image/jpeg', .8);
  }
  async function get() { var r = await MsAuth.rpc('ms_faces'); F = (r && r.faces) || {}; ME = (r && r.me) || null; }
  async function put() { var v = await small(ME.pic); await MsAuth.rpc('ms_face_save', { img: v }); await get(); }
  return {
    load: async function () { try { await get(); if (ME && ME.pic && ME.fresh && !ME.off) await put(); } catch (e) { console.warn('faces', e); } },
    of: function (n) { return Object.prototype.hasOwnProperty.call(F, n) && ok(F[n]) ? F[n] : ''; },
    svg: function (n) { var v = this.of(n); return v ? '<svg class="f" viewBox="0 0 108 108" aria-hidden="true"><image href="' + v + '" width="108" height="108" preserveAspectRatio="xMidYMid slice"/></svg>' : ''; },
    me: function () { return ME; }, // 내 것: pic 카카오 사진 주소, off 그림으로 바꿈
    use: async function (yes) { if (yes) return put(); await MsAuth.rpc('ms_face_off'); await get(); }
  };
})();
