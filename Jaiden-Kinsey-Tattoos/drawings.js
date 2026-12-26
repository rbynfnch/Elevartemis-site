/* =========================================================
   Client discovery questionnaire: flash drawings
   Each drawing is a list of strokes, inked in order over a
   purple stencil. DiscoveryArt.make(name) returns an <svg>
   with an ink(0..1) method.
   ========================================================= */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var FLIP = 'translate(200 0) scale(-1 1)';

  // stroke helpers: each returns one step, a list of [path, transform, options]
  function line(d, o) { return [[d, '', o || {}]]; }
  function pair(d, o) { return [[d, '', o || {}], [d, FLIP, o || {}]]; }
  function spin(d, n, cx, cy, start, o) {
    var out = [];
    for (var i = 0; i < n; i++) out.push([d, 'rotate(' + ((start || 0) + i * 360 / n) + ' ' + cx + ' ' + cy + ')', o || {}]);
    return out;
  }
  function circ(x, y, r) { return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 1 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 1 ' + -2 * r + ' 0z'; }
  function dots(list) { return list.map(function (p) { return 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'h.01'; }).join(''); }
  function star(x, y, r) {
    var k = r * 0.16;
    return 'M' + x + ' ' + (y - r) + 'Q' + (x + k) + ' ' + (y - k) + ' ' + (x + r * .7) + ' ' + y + 'Q' + (x + k) + ' ' + (y + k) + ' ' + x + ' ' + (y + r) +
      'Q' + (x - k) + ' ' + (y + k) + ' ' + (x - r * .7) + ' ' + y + 'Q' + (x - k) + ' ' + (y - k) + ' ' + x + ' ' + (y - r) + 'z';
  }
  function leaf(x, y, dx, dy, fat) { // pointed leaf from x,y to x+dx,y+dy
    var nx = -dy * fat, ny = dx * fat;
    function p(t, s) { return (x + dx * t + nx * s).toFixed(1) + ' ' + (y + dy * t + ny * s).toFixed(1); }
    return 'M' + p(0, 0) + 'C' + p(.25, 1) + ' ' + p(.7, .9) + ' ' + p(1, 0) + 'C' + p(.7, -.9) + ' ' + p(.25, -1) + ' ' + p(0, 0) + 'M' + p(0, 0) + 'L' + p(.8, 0);
  }
  var F = { fill: 1 }, THIN = { w: .9 }, DOT = { dot: 1 };

  var draw = {
    sprig: function () {
      var s = [line('M100 246C97 196 106 130 100 44', { w: 2.4 })], i, y, l, shade = [];
      for (i = 0; i < 7; i++) {
        y = 206 - i * 24; l = 64 - i * 6;
        s.push(pair(leaf(100, y, l, -l * .62, .27), F));
        for (var k = 0; k < 6; k++) shade.push([100 + l * (.25 + k * .09), y - l * .62 * (.25 + k * .09) + 4 + (k % 2) * 2]);
      }
      s.push(line(leaf(100, 48, 0, -36, .24), F));
      s.push(pair(dots(shade), DOT));
      s.push(pair(circ(142, 226, 3.5) + circ(154, 214, 2.5) + circ(132, 240, 2)));
      return s;
    },
    moth: function () {
      var shade = [], i, j;
      for (i = 0; i < 6; i++) for (j = 0; j <= i; j++) shade.push([118 + i * 6, 112 - i * 3 + j * 3.4 - i * 1.5]);
      return [
        pair('M106 98C122 58 164 44 194 54C194 92 170 128 110 128', F),
        pair('M108 128C146 126 166 146 160 174C154 198 138 192 130 220C116 200 106 172 105 146', F),
        pair('M112 102C130 76 160 62 184 64M118 118C146 114 168 98 182 74', THIN),
        pair(circ(156, 86, 10)), pair(circ(156, 86, 4.5)),
        pair(circ(138, 162, 7)), pair('M120 140C136 138 150 146 152 164M118 158C120 172 124 184 130 200', THIN),
        line('M100 78C91 78 89 92 92 104C88 124 90 160 100 190C110 160 112 124 108 104C111 92 109 78 100 78Z', F),
        line('M92 106Q100 112 108 106M91 120Q100 126 109 120M91 134Q100 140 109 134M93 148Q100 154 107 148M95 162Q100 167 105 162', THIN),
        pair('M103 79C106 60 118 46 134 42M108 66l7 1M113 57l7 2M121 49l6 3', { w: 1.3 }),
        pair(dots(shade), DOT),
        line('M112 12A16 16 0 1 0 112 36A13 13 0 1 1 112 12Z'),
        pair(dots([[126, 24], [136, 26], [146, 30]]), DOT),
        line(star(100, 236, 13)), pair(dots([[114, 236], [122, 234], [130, 230]]), DOT)
      ];
    },
    bloom: function () {
      function petal(r, w) { return 'M100 92C' + (100 - w) + ' ' + (92 - r * .35) + ' ' + (100 - w) + ' ' + (92 - r * .8) + ' 100 ' + (92 - r) + 'C' + (100 + w) + ' ' + (92 - r * .8) + ' ' + (100 + w) + ' ' + (92 - r * .35) + ' 100 92Z'; }
      function vein(a, b) { return 'M100 ' + (92 - a) + 'V' + (92 - b) + 'M96 ' + (92 - a) + 'L97 ' + (92 - b + 7) + 'M104 ' + (92 - a) + 'L103 ' + (92 - b + 7); }
      return [
        line('M100 92C104 150 96 200 102 250', { w: 2.4 }),
        line(leaf(101, 214, 60, -34, .26), F), line(leaf(99, 232, -58, -38, .26), F),
        spin(petal(78, 24), 12, 100, 92, 0, F), spin(vein(56, 70), 12, 100, 92, 0, THIN),
        spin(petal(60, 21), 12, 100, 92, 15, F), spin(vein(42, 54), 12, 100, 92, 15, THIN),
        spin(petal(43, 17), 10, 100, 92, 0, F), spin(petal(28, 12), 8, 100, 92, 12, F),
        line(circ(100, 92, 11), F),
        line(dots([[100, 92], [95, 89], [105, 89], [96, 96], [104, 96], [100, 86], [100, 98]]), DOT),
        spin(dots([[100, 4], [100, 9]]), 12, 100, 92, 15, DOT)
      ];
    },
    moon: function () {
      var shade = [], i, j;
      for (i = 0; i < 15; i++) for (j = 0; j < 4; j++) {
        var a = (100 + i * 11.5) * Math.PI / 180, r = 64 - j * (4 + j * 1.2);
        shade.push([96 + Math.cos(a) * r, 104 + Math.sin(a) * r]);
      }
      return [
        line('M124 40A70 70 0 1 0 160 134A56 56 0 1 1 124 40Z', { w: 2.2 }),
        line(dots(shade), DOT),
        line(star(128, 92, 20)), line(star(128, 92, 7), THIN),
        line('M58 166V196M96 175V218M134 164V190', THIN),
        line(star(58, 208, 12)), line(star(96, 232, 14)), line(star(134, 202, 12)),
        line(leaf(150, 156, 28, 20, .26) + leaf(156, 146, 32, 2, .24)),
        line('M96 20V6M62 26L56 14M36 48L25 40M20 76L7 72M16 106H3M20 136L8 141', { w: 1.3 }),
        line(circ(164, 66, 3) + circ(176, 96, 2) + circ(150, 30, 2)),
        line(dots([[150, 80], [154, 108], [170, 80], [112, 70], [108, 112], [140, 120], [170, 116], [78, 214], [116, 212]]), DOT)
      ];
    },
    peak: function () {
      return [
        line('M34 224V106A66 66 0 0 1 166 106V224Z', { w: 2.4 }),
        line('M41 217V106A59 59 0 0 1 159 106V217Z', THIN),
        line(circ(100, 92, 19)),
        spin('M100 67V57', 16, 100, 92, 0, { w: 1.3 }),
        line('M41 176L74 132L88 148L108 108L136 150L146 140L159 160V217H41Z', F),
        line('M108 108L102 128L110 136L104 154M74 132L70 146L77 154M108 108L120 132L117 144L128 158', { w: 1.2 }),
        line('M112 120L122 142M114 128L118 138M126 142L138 164M78 140L86 158M82 146L90 162', THIN),
        line('M41 186Q70 170 100 184T159 180V217H41Z', F),
        line('M104 186C120 194 84 200 96 208C100 212 96 216 92 217M112 186C132 196 104 202 114 210C118 213 116 216 114 217', { w: 1.2 }),
        pair('M56 206V166M56 168L49 178H63ZM56 176L46 189H66ZM56 186L44 201H68Z', { w: 1.3 }),
        line(dots([[72, 194], [78, 200], [74, 208], [84, 206], [126, 198], [122, 208], [130, 206], [68, 204], [80, 192], [132, 194]]), DOT),
        line(star(100, 20, 13)), pair(dots([[114, 21], [124, 24], [134, 29]]), DOT),
        pair(leaf(100, 240, 36, -4, .2) + leaf(134, 236, 26, -8, .24))
      ];
    },
    compass: function () {
      return [
        line(circ(100, 130, 78), { w: 2.2 }), line(circ(100, 130, 70), THIN),
        spin('M100 52V60', 36, 100, 130, 0, THIN),
        spin('M100 130L109 121L100 82L91 121Z', 4, 100, 130, 45, F),
        spin('M100 130L112 118L100 58L88 118Z', 4, 100, 130, 0, F),
        spin('M100 130V58M103 122V80M106 120V94M109 119V106', 4, 100, 130, 0, { w: 1 }),
        line(circ(100, 130, 9), F), line(circ(100, 130, 3)),
        spin(dots([[100, 76], [96, 72], [104, 72], [92, 69], [108, 69], [100, 69]]), 4, 100, 130, 22.5, DOT),
        spin(dots([[100, 76], [96, 72], [104, 72], [92, 69], [108, 69], [100, 69]]), 4, 100, 130, 67.5, DOT),
        line('M100 44V24M92 34L100 22L108 34'),
        line(circ(100, 14, 6)),
        pair(leaf(100, 222, 42, 6, .22) + leaf(140, 228, 30, -8, .24)), line(star(100, 244, 11))
      ];
    },
    hourglass: function () {
      var sand = [], i, j;
      for (i = 0; i < 7; i++) for (j = -i; j <= i; j++) sand.push([100 + j * 5, 170 + i * 5 + Math.abs(j) * .8]);
      for (i = 0; i < 4; i++) for (j = -4 + i; j <= 4 - i; j++) sand.push([100 + j * 6, 88 + i * 8]);
      return [
        line('M52 34H148V46H52ZM58 28H142V34H58Z', { w: 2 }), line('M52 214H148V226H52ZM58 226H142V232H58Z', { w: 2 }),
        pair('M136 46C138 92 106 108 106 130C106 152 138 168 136 214', { w: 2 }),
        pair('M145 46V214M140 46V214', { w: 1.2 }),
        line('M69 82Q100 90 131 82', { w: 1.2 }),
        line(dots(sand), DOT),
        line('M100 120V166', { w: 1, dash: 1 }),
        line('M66 210Q82 184 100 172Q118 184 134 210', { w: 1.2 }),
        pair('M145 190C172 176 172 146 162 118', { w: 1.6 }),
        pair(leaf(165, 172, 20, -10, .3) + leaf(168, 154, 18, -16, .3) + leaf(166, 136, 14, -20, .3) + leaf(162, 120, -2, -24, .28)),
        line(star(100, 12, 10))
      ];
    },
    candle: function () {
      return [
        line('M100 26C80 52 82 74 100 80C118 74 120 52 100 26Z', { w: 2 }),
        line('M100 50C92 62 93 72 100 76C107 72 108 62 100 50Z', THIN), line('M100 70V94'),
        spin('M100 18V6', 1, 100, 56, 0), pair('M124 26L132 16M136 48L149 43M136 68L149 72'),
        line('M78 98Q100 88 122 98V206H78Z', F), line('M78 98Q100 108 122 98'),
        line('M78 104C78 124 86 126 86 112C88 104 92 136 97 134C101 132 98 112 102 108M112 104C110 124 117 128 118 114', { w: 1.4 }),
        line('M116 130V200M112 142V200M108 158V200M104 176V200', THIN),
        line('M52 206H148C146 226 126 232 100 232C74 232 54 226 52 206Z', F), line('M148 210C170 204 172 226 142 222'),
        line('M64 214Q100 222 136 214', THIN),
        line(dots([[84, 160], [84, 170], [84, 180], [84, 190], [89, 175], [89, 186], [89, 196], [70, 222], [80, 225], [90, 226], [100, 227], [110, 226]]), DOT),
        pair(leaf(136, 200, 34, -46, .22) + leaf(140, 204, 44, -22, .22)),
        pair(circ(174, 146, 3) + circ(184, 162, 2)),
        line('M60 244H140', THIN)
      ];
    },
    eye: function () {
      return [
        line('M14 124Q100 48 186 124Q100 196 14 124Z', { w: 2.4 }), line('M22 110Q100 34 178 110', { w: 1.3 }),
        line(circ(100, 122, 33), { w: 2 }), line(circ(100, 122, 14)), line(circ(100, 122, 9)),
        spin('M100 105V92', 24, 100, 122, 0, THIN),
        line(star(108, 113, 6), F),
        pair('M100 58V38M122 62L128 42M143 71L153 53M161 84L174 69', { w: 1.6 }),
        pair(dots([[146, 112], [152, 116], [146, 122], [154, 124], [146, 132], [160, 120], [140, 144], [148, 140], [156, 134]]), DOT),
        line('M100 176C92 190 92 200 100 203C108 200 108 190 100 176Z'), pair('M128 170C122 181 122 189 128 191C134 189 134 181 128 170Z'),
        line('M100 212V228', THIN), line(star(100, 240, 11)),
        line('M108 6A13 13 0 1 0 108 27A11 11 0 1 1 108 6Z'),
        pair(leaf(118, 240, 34, -14, .24) + leaf(140, 228, 30, -22, .24))
      ];
    },
    key: function () {
      return [
        line(circ(100, 42, 20), { w: 2 }), pair(circ(130, 74, 20), { w: 2 }),
        line(circ(100, 42, 12), { w: 1.2 }), pair(circ(130, 74, 12), { w: 1.2 }),
        line(circ(100, 70, 13), F), line(star(100, 70, 9)),
        line('M90 94H110V102H90ZM93 102H107V108H93Z', F),
        line('M70 154C84 136 116 162 130 142', { w: 1.4 }),
        line('M95 108H105V226Q100 234 95 226Z', F), line('M102 112V224', THIN),
        line('M105 182H134V194H124V200H134V214H105', { w: 2 }), line('M110 187H128M110 208H128', THIN),
        line(leaf(70, 154, -34, -12, .26) + leaf(72, 152, -28, 20, .26) + leaf(130, 142, 34, -14, .26) + leaf(128, 144, 30, 16, .26)),
        line(dots([[100, 34], [96, 38], [104, 38], [100, 48], [124, 72], [130, 78], [136, 72], [64, 72], [70, 78], [76, 72]]), DOT),
        line(circ(52, 186, 3) + circ(60, 200, 2) + circ(154, 168, 3)), line(star(58, 220, 10)), line(star(156, 232, 9))
      ];
    }
  };

  function node(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  window.DiscoveryArt = {
    make: function (name) {
      var svg = node('svg', { viewBox: '0 0 200 260', 'aria-hidden': 'true', focusable: 'false', 'class': 'dq-art' });
      var steps = draw[name]();
      var stencil = node('g', { 'class': 'dq-stencil' }, svg), inkG = node('g', { 'class': 'dq-ink' }, svg);
      var inked = steps.map(function (step) {
        return step.map(function (s) {
          function put(g) {
            var o = s[2], a = { d: s[0], 'stroke-width': o.dot ? 2.1 : (o.w || 1.7) };
            if (s[1]) a.transform = s[1];
            if (o.fill) a['class'] = 'is-filled';
            return node('path', a, g);
          }
          put(stencil);
          var p = put(inkG);
          if (!s[2].dot) p.setAttribute('pathLength', 1);
          p._dot = s[2].dot;
          return p;
        });
      });
      svg.ink = function (amount) {
        inked.forEach(function (paths, i) {
          var t = Math.max(0, Math.min(1, amount * inked.length - i));
          paths.forEach(function (p) {
            p.style.opacity = p._dot ? t : (t > 0 ? 1 : 0);
            if (!p._dot) { p.style.strokeDasharray = '1 1'; p.style.strokeDashoffset = 1 - t; }
          });
        });
      };
      svg.ink(0);
      return svg;
    }
  };
})();
