(function () {
  var W = 0, H = 0, SP = null, T = [], A = null, B = null, snap = 0, snapT = 0;
  function init(S) {
    W = S.W; H = S.H; SP = AK.glow('rgba(255,206,168,1)', 32);
    A = { x: W * .16, y: H * .28 }; B = { x: W * .84, y: H * .74 };
    T = [];
    for (var i = 0; i < 120; i++) T.push({ u: i / 119, o: Math.random() * 6.3, r: .5 + Math.random() * 1.6, s: Math.random() });
  }
  function resize(w, h) { W = w; H = h; A = { x: W * .16, y: H * .28 }; B = { x: W * .84, y: H * .74 }; }
  function frame(c, S) {
    var t = S.t, p = S.p, ptr = S.ptr;
    var taut = AK.clamp((p - .35) / .45, 0, 1);
    var sag = (1 - taut) * Math.min(W, H) * .22;
    if (p > .86 && !snap) { snap = 1; snapT = t; }
    if (p < .6) snap = 0;
    var bend = 0;
    if (ptr.inside) bend = (ptr.x - W / 2) * .12;
    var broken = snap && (t - snapT) < 1.2;
    c.globalCompositeOperation = 'lighter';
    for (var i = 0; i < T.length; i++) {
      var q = T[i], u = q.u;
      var x = A.x + (B.x - A.x) * u + Math.sin(u * Math.PI) * bend;
      var y = A.y + (B.y - A.y) * u + Math.sin(u * Math.PI) * sag;
      if (broken) {
        var k = (t - snapT);
        y += k * 160 * (0.3 + q.s) * Math.sin(u * Math.PI);
        x += Math.sin(q.o + k * 3) * k * 40 * Math.sin(u * Math.PI);
      }
      var wob = Math.sin(t * 1.4 + q.o) * (1.4 + taut * 3);
      c.globalAlpha = broken ? Math.max(0, 1 - (t - snapT)) * .8 : .25 + .55 * Math.sin(u * Math.PI);
      c.drawImage(SP, x + wob - q.r * 3, y - q.r * 3, q.r * 6, q.r * 6);
    }
    [[A, 'rgba(255,206,168,1)'], [B, 'rgba(168,206,255,1)']].forEach(function (o) {
      var b = o[0];
      c.globalAlpha = .9; c.drawImage(SP, b.x - 46, b.y - 46, 92, 92);
      c.globalAlpha = 1; c.fillStyle = o[1];
      c.beginPath(); c.arc(b.x, b.y, 2.4, 0, 6.2832); c.fill();
    });
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  AK.start({ init: init, frame: frame, resize: resize });
  AK.sound('assets/amb.mp3');
})();
