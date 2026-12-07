/* La muerte de Aquiles · efectos de las pinturas
   Cada pintura (1600 × 900) tiene su "escena": agua que se mueve, luz que respira,
   partículas, brasas, estrellas y la flecha. Todo se dibuja en dos lienzos
   superpuestos a la imagen: uno normal y otro en modo "screen" para la luz.
   Para ajustar una escena, editar el objeto ESCENAS (coordenadas en píxeles de la pintura). */
(function () {
  "use strict";
  var W = 1600, H = 900;
  var reducir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ORO = [255, 214, 150], PALIDO = [222, 232, 255], BLANCO = [255, 248, 232], BRASA = [255, 150, 60];

  var ESCENAS = {
    "troya-amanecer-murallas": {
      agua: [{ r: [0, 474, 1600, 652], amp: 2.2 }],
      luz: [{ x: 1185, y: 448, r: 300, c: ORO, a: 0.42 }],
      rayos: { x: 1185, y: 448, c: ORO, a: 0.07 },
      destellos: { r: [[930, 480, 1460, 648]], n: 22, c: BLANCO },
      motas: { r: [0, 150, 1600, 640], n: 26, c: ORO, vy: -6 },
      niebla: { y: 560, n: 4, c: [255, 225, 200], a: 0.08 }
    },
    "patroclo-sombra-orilla": {
      agua: [{ r: [0, 442, 1600, 712], amp: 2.6 }],
      luz: [{ x: 470, y: 600, r: 260, c: PALIDO, a: 0.4, p: 6 }],
      destellos: { r: [[395, 455, 560, 735], [700, 455, 980, 650]], n: 20, c: PALIDO },
      motas: { r: [380, 440, 590, 760], n: 22, c: PALIDO, vy: -14, vida: 7 },
      niebla: { y: 640, n: 5, c: [230, 232, 255], a: 0.1 }
    },
    "paris-muralla-troya": {
      agua: [{ r: [530, 476, 1600, 638], amp: 2 }],
      luz: [{ x: 1180, y: 448, r: 280, c: ORO, a: 0.4 }],
      destellos: { r: [[960, 482, 1420, 636]], n: 18, c: BLANCO },
      motas: { r: [0, 120, 1600, 600], n: 22, c: ORO, vy: -5 }
    },
    "aquiles-armadura-mar": {
      agua: [{ r: [0, 470, 470, 752], amp: 2.2 }, { r: [690, 470, 1600, 752], amp: 2.4 }],
      luz: [{ x: 1000, y: 432, r: 260, c: ORO, a: 0.38 }],
      destellos: { r: [[870, 474, 1130, 745]], n: 24, c: BLANCO },
      motas: { r: [0, 150, 1600, 700], n: 18, c: ORO, vy: -4 }
    },
    "ftia-playa-muchachos": {
      agua: [{ r: [0, 338, 585, 560], amp: 2.2 }, { r: [935, 338, 1600, 560], amp: 2.2 }],
      destellos: { r: [[0, 345, 585, 545], [935, 345, 1600, 545]], n: 34, c: [255, 255, 255] },
      niebla: { y: 160, n: 5, c: [255, 255, 255], a: 0.16, h: 70 },
      motas: { r: [0, 560, 1600, 900], n: 14, c: [255, 240, 210], vy: -3, vx: 10 }
    },
    "campamento-aqueo-noche": {
      estrellas: "384,6,511,10,1561,12,549,13,1468,14,952,14,1598,23,952,26,1280,31,147,33,712,41,1004,43,1070,62,1151,68,1433,72,835,84,638,89,21,95,119,103,985,103,540,113,1132,114,444,122,975,122,405,134,260,142,1120,154,687,160,227,169,866,170,1254,170,650,177,151,197,1515,197,1245,200,166,200,1182,205,1085,214,637,219,299,225,598,236,1367,236,1407,236,29,241,1367,254,657,264,601,270,1060,274,1423,278,257,283,766,284,833,287,1387,290,269,297,1567,299,941,305,470,309,144,310,296,318,183,319,576,319,1112,321,1569,323,348,327,764,325,1559,327,869,333,361,342,1252,344,744,346,48,347,1245,354,7,361,3,372,1125,374,1222,399,246,411,1204,410,292,415,421,431,447,434,218,436,290,439,1031,448",
      fuego: [[527, 631, 46], [988, 676, 40], [310, 698, 42], [1277, 734, 70], [740, 750, 26]],
      niebla: { y: 560, n: 4, c: [150, 150, 210], a: 0.07 }
    },
    "paris-arco-flecha": {
      figuras: { fondo: "apunta-fondo", ciclo: 9, pistas: [
        [{ s: "apunta-paris-tensa", t: [0, 6.1] }, { s: "apunta-paris-suelta", t: [6.1, 9] }],
        [{ s: "apunta-aquiles-pie", t: [0, 7.8] }, { s: "apunta-aquiles-cae", t: [7.8, 9] }]
      ] },
      luz: [{ x: 1250, y: 480, r: 300, c: ORO, a: 0.3 }],
      motas: { r: [0, 100, 1600, 640], n: 22, c: ORO, vy: -4 },
      flecha: { de: [497, 443], a: [1262, 510], arco: -400, s0: 1, s1: 0.45, dur: 1.7, ciclo: 9, inicio: 6.1 }
    },
    "paris-duda-muralla": {
      niebla: { y: 520, n: 7, c: [225, 225, 235], a: 0.13, h: 90 },
      motas: { r: [0, 0, 1600, 760], n: 40, c: [236, 232, 240], vy: 9, vx: -6, vida: 11 },
      luz: [{ x: 1125, y: 540, r: 240, c: PALIDO, a: 0.16, p: 8 }]
    },
    "aquiles-urna-patroclo": {
      agua: [{ r: [0, 546, 560, 772], amp: 2.6 }, { r: [945, 546, 1600, 772], amp: 2.6 }],
      luz: [{ x: 760, y: 540, r: 320, c: ORO, a: 0.3, p: 8 }, { x: 1150, y: 780, r: 90, c: BRASA, a: 0.35, p: 3 }],
      destellos: { r: [[930, 660, 1070, 770], [150, 560, 540, 760]], n: 16, c: ORO },
      brasas: { p: [[1100, 778], [1140, 770], [1185, 778]], n: 7, c: BRASA }
    },
    "aquiles-despedida": {
      agua: [{ r: [0, 506, 520, 772], amp: 2.4 }, { r: [690, 506, 1600, 772], amp: 2.4 }],
      luz: [{ x: 795, y: 470, r: 300, c: ORO, a: 0.45 }, { x: 905, y: 545, r: 90, c: PALIDO, a: 0.4, p: 4 }],
      rayos: { x: 795, y: 470, c: ORO, a: 0.06 },
      destellos: { r: [[280, 512, 520, 765], [700, 512, 1250, 765]], n: 22, c: BLANCO },
      motas: { r: [0, 120, 1600, 700], n: 18, c: ORO, vy: -4 }
    },
    
    
    
    "apolo-cielo": {
      luz: [{ x: 1000, y: 230, r: 300, c: ORO, a: 0.3, p: 8 }, { x: 1250, y: 480, r: 260, c: ORO, a: 0.25 }],
      motas: { r: [500, 0, 1500, 640], n: 34, c: ORO, vy: -5, vida: 10 }
    },
    "tetis-mar": {
      agua: [{ r: [0, 506, 1600, 772], amp: 2.6 }],
      luz: [{ x: 795, y: 470, r: 280, c: ORO, a: 0.35 }, { x: 1060, y: 400, r: 260, c: PALIDO, a: 0.32, p: 6 }],
      destellos: { r: [[420, 512, 1300, 765]], n: 26, c: BLANCO },
      motas: { r: [880, 220, 1240, 740], n: 22, c: PALIDO, vy: -8, vida: 8 }
    },
    "noche-juntos": {
      estrellas: "1288,339,457,22,613,171,78,419,1043,98,1558,377,1350,164,1082,25,888,114,102,285,1392,95,1395,7,1131,0,698,85,519,338,238,293,717,335,511,335,811,212,23,391,137,354,1521,167,1498,233,1186,283,1094,194,1025,44,1107,266,1277,81,624,335,1141,257,1505,416,1294,64,1140,356,885,201,1533,133,1,176,1010,392,523,415,300,345,648,30,1372,348,843,108,786,232,1383,117,715,24,312,143,1484,373,727,280,1374,141,638,249,1179,210,1115,2,62,62,325,20,347,252,559,153,666,285,1505,157,1130,143,369,365,808,304,505,207,80,18,763,349,32,233,956,306,839,236,984,104,884,282,1584,313,1528,123,418,19,26,103,261,289,399,27,1084,210,878,190,781,387,322,307,309,136,148,392,281,0,96,90,962,412,1424,101,1474,42,1366,166,516,262,811,43,1316,202,620,397,1407,175,597,151,443,96,99,227,40,65,1469,56,1521,47,655,336,108,390,1094,109,398,374,1519,29,294,169,1185,299,531,178,618,286,536,185,107,154,803,234,969,238,415,132,1418,209,222,328,756,199,209,216,399,143,637,329,21,419,1085,82,1050,79,55,29,252,76,390,346,9,24,1490,343,24,391,423,245,327,409,913,240,450,308,953,35,1292,280,1046,109,486,216,940,76,406,377,390,293,1594,376,532,244",
      agua: [{ r: [0, 442, 735, 705], amp: 2.4 }, { r: [855, 442, 1600, 705], amp: 2.4 }],
      luz: [{ x: 796, y: 668, r: 130, c: [255, 236, 210], a: 0.45, p: 5 }, { x: 1240, y: 150, r: 170, c: PALIDO, a: 0.35, p: 9 }],
      destellos: { r: [[1150, 450, 1330, 700]], n: 22, c: PALIDO }
    },
    "muerte-aquiles-flecha": {
      figuras: { fondo: "muerte-fondo", ciclo: 600, repetir: false, pistas: [
        [{ s: "muerte-aquiles-cae", t: [0, 3.2], sale: 0.9 }],
        [{ s: "muerte-aquiles-yace", t: [2.4, 600], entra: 0.9 }],
        [{ s: "muerte-patroclo", t: [4.2, 600], entra: 2.6 }]
      ] },
      luz: [{ x: 640, y: 495, r: 240, c: ORO, a: 0.3 }, { x: 425, y: 570, r: 230, c: [255, 240, 205], a: 0.38, p: 5 }],
      motas: { r: [330, 420, 520, 680], n: 22, c: [255, 236, 200], vy: -12, vida: 6 }
    },
    "patroclo-epilogo-tumulo": {
      agua: [{ r: [0, 496, 1600, 598], amp: 2 }, { r: [790, 598, 1600, 735], amp: 2.2 }],
      luz: [{ x: 980, y: 482, r: 320, c: ORO, a: 0.42 }, { x: 485, y: 600, r: 120, c: BLANCO, a: 0.3, p: 5 }],
      rayos: { x: 980, y: 482, c: ORO, a: 0.06 },
      destellos: { r: [[455, 500, 515, 620], [840, 500, 1180, 730]], n: 26, c: BLANCO },
      motas: { r: [320, 590, 740, 690], n: 26, c: ORO, vy: -16, vida: 9 }
    },
    "aquiles-hacia-las-puertas": {
      figuras: { fondo: "puertas-fondo", ciclo: 600, repetir: false, pistas: [
        [{ s: "puertas-paris-tensa", t: [0, 1.5], entra: 0.3 }, { s: "puertas-paris-suelta", t: [1.5, 600] }],
        caminar("puertas-aquiles-a", "puertas-aquiles-b", 0, 3.5, -25, 15, 0.35).concat([{ s: "puertas-aquiles-cae", t: [3.5, 600] }])
      ] },
      luz: [{ x: 640, y: 495, r: 260, c: ORO, a: 0.35 }],
      motas: { r: [0, 200, 900, 900], n: 24, c: ORO, vy: -4, vx: 6 },
      flecha: { de: [1268, 40], a: [545, 652], arco: 380, s0: 0.55, s1: 0.85, dur: 2.0, ciclo: 600, inicio: 1.5, unaVez: true }
    },
  };

  /* ---------- figuras animadas: capas pintadas que cambian de pose ---------- */
  var CAPAS = {"puertas-aquiles-a":[508,433],"puertas-aquiles-b":[508,433],"puertas-aquiles-cae":[516,517],"puertas-paris-tensa":[1259,1],"puertas-paris-suelta":[1268,3],"muerte-aquiles-cae":[516,517],"apunta-paris-tensa":[187,289],"apunta-paris-suelta":[187,296],"apunta-aquiles-pie":[1245,457],"apunta-aquiles-cae":[1219,479],"muerte-aquiles-yace":[479,626],"muerte-patroclo":[389,489]};
  function caminar(a, b, t0, t1, d0, d1, paso) { // alterna dos poses mientras avanza
    var out = [], t = t0;
    for (var k = 0; t < t1 - 1e-6; k++) {
      var u = Math.min(t1, t + paso);
      out.push({ s: k % 2 ? b : a, t: [t, u], dx: [d0 + (d1 - d0) * (t - t0) / (t1 - t0), d0 + (d1 - d0) * (u - t0) / (t1 - t0)], entra: k === 0 ? 0.35 : 0 });
      t = u;
    }
    return out;
  }
  function ruta(p) { return (window.IMAGENES_AQUILES && window.IMAGENES_AQUILES[p]) || p; }
  var cacheImg = {};
  function imagen(p) {
    if (!cacheImg[p]) { var im = new Image(); im.decoding = "async"; im.src = ruta(p); cacheImg[p] = im; }
    return cacheImg[p];
  }

  /* ---------- utilidades ---------- */
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function rgba(c, a) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
  var sprites = {};
  function sprite(c) { // punto de luz suave
    var k = c.join(",");
    if (sprites[k]) return sprites[k];
    var s = document.createElement("canvas"); s.width = s.height = 64;
    var g = s.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, rgba(c, 1)); gr.addColorStop(0.18, rgba(c, 0.75));
    gr.addColorStop(0.45, rgba(c, 0.18)); gr.addColorStop(1, rgba(c, 0));
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return (sprites[k] = s);
  }
  function punto(ctx, c, x, y, rw, rh, a) {
    if (a <= 0) return;
    ctx.globalAlpha = Math.min(1, a);
    ctx.drawImage(sprite(c), x - rw, y - rh, rw * 2, rh * 2);
  }
  function elegirRect(rs) { // rectángulo al azar, ponderado por área
    var tot = 0, i; for (i = 0; i < rs.length; i++) tot += (rs[i][2] - rs[i][0]) * (rs[i][3] - rs[i][1]);
    var x = Math.random() * tot;
    for (i = 0; i < rs.length; i++) { x -= (rs[i][2] - rs[i][0]) * (rs[i][3] - rs[i][1]); if (x <= 0) return rs[i]; }
    return rs[rs.length - 1];
  }

  /* ---------- una escena ---------- */
  function Escena(cont, img, cfg, opciones) {
    var self = this;
    this.img = img; this.cfg = cfg; this.t = 0; this.vivo = true;
    this.base = mk("fx fx-base"); this.luz = mk("fx fx-luz");
    function mk(cls) {
      var c = document.createElement("canvas"); c.width = W; c.height = H; c.className = cls;
      c.setAttribute("aria-hidden", "true"); cont.appendChild(c); return c;
    }
    this.cb = this.base.getContext("2d"); this.cl = this.luz.getContext("2d");
    if (cfg.figuras) {
      this.fondoFig = imagen("img/anim/" + cfg.figuras.fondo + ".webp");
      cfg.figuras.pistas.forEach(function (p) { p.forEach(function (seg) { imagen("img/anim/" + seg.s + ".webp"); }); });
    }
    this.desfase = opciones && opciones.desfase || 0; // para sincronizar con los subtítulos

    // agua: un lienzo auxiliar y una máscara con bordes suaves por zona
    this.aguas = (cfg.agua || []).map(function (z) {
      var r = z.r, w = r[2] - r[0], h = r[3] - r[1];
      var oc = document.createElement("canvas"); oc.width = w; oc.height = h;
      var m = document.createElement("canvas"); m.width = w; m.height = h;
      var g = m.getContext("2d");
      var fl = r[0] > 0 ? 40 : 0, fr = r[2] < W ? 40 : 0, ft = 22, fb = r[3] < H ? 14 : 0;
      var gx = g.createLinearGradient(0, 0, w, 0);
      gx.addColorStop(0, fl ? "rgba(0,0,0,0)" : "#000"); gx.addColorStop(Math.min(.49, fl / w || 0), "#000");
      gx.addColorStop(Math.max(.51, 1 - fr / w), "#000"); gx.addColorStop(1, fr ? "rgba(0,0,0,0)" : "#000");
      g.fillStyle = gx; g.fillRect(0, 0, w, h);
      g.globalCompositeOperation = "destination-in";
      var gy = g.createLinearGradient(0, 0, 0, h);
      gy.addColorStop(0, "rgba(0,0,0,0)"); gy.addColorStop(Math.min(.49, ft / h), "#000");
      gy.addColorStop(Math.max(.51, 1 - fb / h), "#000"); gy.addColorStop(1, fb ? "rgba(0,0,0,0)" : "#000");
      g.fillStyle = gy; g.fillRect(0, 0, w, h);
      return { z: z, oc: oc, ox: oc.getContext("2d"), m: m };
    });

    // partículas
    var mo = cfg.motas;
    this.motas = [];
    if (mo) for (var i = 0; i < mo.n; i++) this.motas.push(this.nuevaMota(true));
    this.dest = [];
    if (cfg.destellos) for (i = 0; i < cfg.destellos.n; i++) this.dest.push(this.nuevoDestello(true));
    this.brasas = [];
    this.estrellas = [];
    if (cfg.estrellas) {
      var v = cfg.estrellas.split(",").map(Number);
      for (i = 0; i < v.length; i += 2) this.estrellas.push({ x: v[i], y: v[i + 1], f: rnd(0, 6.28), v: rnd(0.6, 1.8), b: Math.random() < 0.18 });
    }
    this.nieblas = [];
    if (cfg.niebla) for (i = 0; i < cfg.niebla.n; i++)
      this.nieblas.push({ x: rnd(-200, W + 200), y: cfg.niebla.y + rnd(-1, 1) * (cfg.niebla.h || 60), rx: rnd(260, 520), ry: rnd(40, 80), v: rnd(4, 11) * (Math.random() < 0.5 ? -1 : 1) });
    this.fuegos = (cfg.fuego || []).map(function (f) { return { x: f[0], y: f[1], r: f[2], f: [rnd(0, 9), rnd(0, 9), rnd(0, 9)] }; });
    this.chispas = [];
  }

  Escena.prototype.nuevaMota = function (inicial) {
    var m = this.cfg.motas, r = m.r, vida = (m.vida || 9) * rnd(0.6, 1.3);
    return { x: rnd(r[0], r[2]), y: rnd(r[1], r[3]), vx: (m.vx || 0) + rnd(-4, 4), vy: (m.vy || -5) * rnd(0.6, 1.4),
      s: rnd(1.2, 3.4), vida: vida, edad: inicial ? rnd(0, vida) : 0, f: rnd(0, 6.28) };
  };
  Escena.prototype.nuevoDestello = function (inicial) {
    var d = this.cfg.destellos, r = elegirRect(d.r), vida = rnd(0.5, 1.6);
    return { x: rnd(r[0], r[2]), y: rnd(r[1], r[3]), s: rnd(1.2, 3), vida: vida, edad: inicial ? rnd(-vida, vida) : rnd(-0.8, 0) };
  };

  Escena.prototype.paso = function (dt) {
    var t = (this.t += dt), cfg = this.cfg, cb = this.cb, cl = this.cl, img = this.img, i, p;
    cb.clearRect(0, 0, W, H); cl.clearRect(0, 0, W, H);
    var sx = img.naturalWidth / W, sy = img.naturalHeight / H;

    /* figuras: el fondo sin personajes y, encima, la pose que toca en este momento */
    if (cfg.figuras && this.fondoFig.complete && this.fondoFig.naturalWidth) {
      var fg = cfg.figuras, tl = fg.repetir === false ? Math.min(t + this.desfase, fg.ciclo - 0.001) : ((t + this.desfase) % fg.ciclo + fg.ciclo) % fg.ciclo;
      cb.globalAlpha = 1; cb.drawImage(this.fondoFig, 0, 0, W, H);
      for (var pi = 0; pi < fg.pistas.length; pi++) {
        var pista = fg.pistas[pi];
        for (var si = 0; si < pista.length; si++) {
          var sg = pista[si];
          if (tl < sg.t[0] || tl >= sg.t[1]) continue;
          var im = imagen("img/anim/" + sg.s + ".webp"), pos = CAPAS[sg.s];
          if (!im.complete || !im.naturalWidth || !pos) break;
          var u2 = (tl - sg.t[0]) / (sg.t[1] - sg.t[0]), dxx = sg.dx ? sg.dx[0] + (sg.dx[1] - sg.dx[0]) * u2 : 0, al2 = 1;
          if (sg.entra) al2 = Math.min(al2, (tl - sg.t[0]) / sg.entra);
          if (sg.sale) al2 = Math.min(al2, (sg.t[1] - tl) / sg.sale);
          cb.globalAlpha = Math.max(0, Math.min(1, al2));
          cb.drawImage(im, pos[0] + dxx, pos[1]);
          break;
        }
      }
      cb.globalAlpha = 1;
    }

    /* agua: la pintura redibujada en franjas que ondulan */
    if (img.complete && img.naturalWidth) for (i = 0; i < this.aguas.length; i++) {
      var a = this.aguas[i], r = a.z.r, w = a.oc.width, h = a.oc.height, ox = a.ox, amp = a.z.amp || 2;
      ox.globalCompositeOperation = "source-over"; ox.clearRect(0, 0, w, h);
      for (var y = 0; y < h; y += 3) {
        var prof = 0.35 + 0.65 * (y / h);
        var d = amp * prof * (Math.sin(y * 0.11 + t * 1.7) + 0.55 * Math.sin(y * 0.037 - t * 0.9 + 1.3));
        var dy = 0.8 * prof * Math.sin(y * 0.07 + t * 1.2);
        ox.drawImage(img, (r[0] - d) * sx, Math.max(0, r[1] + y + dy) * sy, w * sx, 3 * sy, 0, y, w, 3);
      }
      ox.globalCompositeOperation = "destination-in"; ox.drawImage(a.m, 0, 0);
      cb.drawImage(a.oc, r[0], r[1]);
    }

    /* niebla */
    if (this.nieblas.length) {
      var nb = cfg.niebla;
      for (i = 0; i < this.nieblas.length; i++) {
        p = this.nieblas[i]; p.x += p.v * dt;
        if (p.x > W + 600) p.x = -600; if (p.x < -600) p.x = W + 600;
        punto(cl, nb.c, p.x, p.y + 8 * Math.sin(t * 0.2 + i), p.rx, p.ry, nb.a * (0.75 + 0.25 * Math.sin(t * 0.3 + i * 2)));
      }
    }

    /* luz que respira */
    (cfg.luz || []).forEach(function (l, k) {
      var per = l.p || 7, b = 0.5 + 0.5 * Math.sin(t * 6.283 / per + k * 1.7);
      punto(cl, l.c, l.x, l.y, l.r * (0.92 + 0.12 * b), l.r * (0.92 + 0.12 * b), l.a * (0.65 + 0.35 * b));
    });

    /* rayos de sol muy suaves */
    if (cfg.rayos) {
      var ry = cfg.rayos; cl.save(); cl.translate(ry.x, ry.y); cl.globalCompositeOperation = "lighter";
      for (i = 0; i < 7; i++) {
        var ang = -2.6 + i * 0.36 + 0.05 * Math.sin(t * 0.15 + i), al = ry.a * (0.5 + 0.5 * Math.sin(t * 0.4 + i * 1.9));
        cl.rotate(0); cl.save(); cl.rotate(ang);
        var gr = cl.createLinearGradient(0, 0, 700, 0);
        gr.addColorStop(0, rgba(ry.c, al)); gr.addColorStop(1, rgba(ry.c, 0));
        cl.fillStyle = gr; cl.beginPath(); cl.moveTo(0, 0); cl.lineTo(700, -38); cl.lineTo(700, 38); cl.closePath(); cl.globalAlpha = 1; cl.fill();
        cl.restore();
      }
      cl.restore();
    }

    /* destellos sobre el agua */
    if (this.dest.length) {
      var dc = cfg.destellos.c;
      for (i = 0; i < this.dest.length; i++) {
        p = this.dest[i]; p.edad += dt;
        if (p.edad > p.vida) { this.dest[i] = this.nuevoDestello(false); continue; }
        if (p.edad < 0) continue;
        var k2 = Math.sin(Math.PI * p.edad / p.vida);
        punto(cl, dc, p.x, p.y, p.s * 7, p.s * 1.6, 0.9 * k2);
        punto(cl, [255, 255, 255], p.x, p.y, p.s * 2, p.s * 0.8, 0.8 * k2 * k2);
      }
    }

    /* estrellas: titilan sobre las pintadas */
    for (i = 0; i < this.estrellas.length; i++) {
      p = this.estrellas[i];
      var e = 0.5 + 0.5 * Math.sin(t * p.v + p.f), e2 = e * e;
      punto(cl, [235, 238, 255], p.x, p.y, 7, 7, 0.55 * e2);
      if (p.b && e > 0.8) {
        cl.globalAlpha = (e - 0.8) * 3; cl.strokeStyle = "rgba(240,242,255,.7)"; cl.lineWidth = 1;
        cl.beginPath(); cl.moveTo(p.x - 9, p.y); cl.lineTo(p.x + 9, p.y); cl.moveTo(p.x, p.y - 9); cl.lineTo(p.x, p.y + 9); cl.stroke();
      }
    }

    /* fogatas y sus chispas */
    for (i = 0; i < this.fuegos.length; i++) {
      p = this.fuegos[i];
      var fl = 0.5 + 0.22 * Math.sin(t * 7.1 + p.f[0]) + 0.16 * Math.sin(t * 11.3 + p.f[1]) + 0.12 * Math.sin(t * 3.7 + p.f[2]);
      punto(cl, [255, 170, 80], p.x, p.y - p.r * 0.3, p.r * (1.6 + 0.3 * fl), p.r * (1.9 + 0.4 * fl), 0.35 + 0.35 * fl);
      punto(cl, [255, 230, 170], p.x, p.y - p.r * 0.1, p.r * 0.5, p.r * 0.6, 0.4 + 0.4 * fl);
      if (Math.random() < dt * (p.r / 9)) this.brasas.push({ x: p.x + rnd(-p.r * .4, p.r * .4), y: p.y - p.r * 0.3, vx: rnd(-10, 10), vy: rnd(-70, -35), vida: rnd(1.4, 3.2), edad: 0, s: rnd(0.9, 2.2), f: rnd(0, 6), c: BRASA });
    }
    if (cfg.brasas) cfg.brasas.p.forEach(function (q) {
      if (Math.random() < dt * cfg.brasas.n / 5) this.brasas.push({ x: q[0] + rnd(-30, 30), y: q[1], vx: rnd(-8, 8), vy: rnd(-40, -18), vida: rnd(2, 4), edad: 0, s: rnd(0.8, 1.8), f: rnd(0, 6), c: cfg.brasas.c });
    }, this);
    for (i = this.brasas.length - 1; i >= 0; i--) {
      p = this.brasas[i]; p.edad += dt;
      if (p.edad > p.vida) { this.brasas.splice(i, 1); continue; }
      p.x += (p.vx + 14 * Math.sin(t * 2 + p.f)) * dt; p.y += p.vy * dt; p.vy *= 0.995;
      var vb = 1 - p.edad / p.vida, tw = 0.65 + 0.35 * Math.sin(t * 13 + p.f);
      punto(cl, p.c, p.x, p.y, p.s * 3.2, p.s * 3.2, vb * tw);
    }

    /* motas de polvo o de luz */
    if (this.motas.length) {
      var mc = cfg.motas.c;
      for (i = 0; i < this.motas.length; i++) {
        p = this.motas[i]; p.edad += dt;
        if (p.edad > p.vida) { this.motas[i] = this.nuevaMota(false); continue; }
        p.x += (p.vx + 6 * Math.sin(t * 0.7 + p.f)) * dt; p.y += p.vy * dt;
        var u = p.edad / p.vida, am = Math.sin(Math.PI * u) * (0.55 + 0.25 * Math.sin(t * 2.3 + p.f));
        punto(cl, mc, p.x, p.y, p.s * 3, p.s * 3, am);
      }
    }

    /* la flecha */
    if (cfg.flecha) this.flecha(cfg.flecha, t + this.desfase, dt);

    cb.globalAlpha = 1; cl.globalAlpha = 1;
  };

  Escena.prototype.flecha = function (f, t, dt) {
    var cb = this.cb, cl = this.cl;
    var local = ((t - f.inicio) % f.ciclo + f.ciclo) % f.ciclo;
    if (t < f.inicio) return;
    if (f.unaVez && t > f.inicio + f.dur + 1.2) return;
    var x0 = f.de[0], y0 = f.de[1], x1 = f.a[0], y1 = f.a[1];
    var mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    var cx = mx - dy / L * f.arco, cy = my + dx / L * f.arco; // punto de control (arco)
    function pos(u) { var v = 1 - u; return [v * v * x0 + 2 * v * u * cx + u * u * x1, v * v * y0 + 2 * v * u * cy + u * u * y1]; }
    function tan(u) { return Math.atan2(2 * (1 - u) * (cy - y0) + 2 * u * (y1 - cy), 2 * (1 - u) * (cx - x0) + 2 * u * (x1 - cx)); }
    var u, s, ang, p;
    if (local < f.dur) {
      u = local / f.dur; u = u * (0.55 + 0.45 * u); // acelera hacia el blanco
      s = f.s0 + (f.s1 - f.s0) * u; p = pos(u); ang = tan(u);
      // estela luminosa
      var u0 = Math.max(0, u - 0.22), q = pos(u0);
      cl.globalAlpha = 1; cl.lineCap = "round";
      var g = cl.createLinearGradient(q[0], q[1], p[0], p[1]);
      g.addColorStop(0, "rgba(255,225,160,0)"); g.addColorStop(1, "rgba(255,236,190,.55)");
      cl.strokeStyle = g; cl.lineWidth = 9 * s; cl.beginPath(); cl.moveTo(q[0], q[1]);
      for (var k = 1; k <= 8; k++) { var w = pos(u0 + (u - u0) * k / 8); cl.lineTo(w[0], w[1]); } cl.stroke();
      cl.lineWidth = 2.2 * s; g = cl.createLinearGradient(q[0], q[1], p[0], p[1]);
      g.addColorStop(0, "rgba(255,250,235,0)"); g.addColorStop(1, "rgba(255,250,235,.95)"); cl.strokeStyle = g; cl.stroke();
      dibujarFlecha(cb, p[0], p[1], ang, s, 1);
      punto(cl, [255, 240, 205], p[0], p[1], 22 * s, 22 * s, 0.45);
    } else {
      var tras = local - f.dur;
      // destello del impacto
      if (tras < 0.9) {
        var k3 = 1 - tras / 0.9;
        punto(cl, [255, 236, 190], x1, y1, 30 + 90 * (1 - k3), 30 + 90 * (1 - k3), 0.9 * k3 * k3);
        if (tras < dt * 1.5) for (var j = 0; j < 14; j++) this.chispas.push({ x: x1, y: y1, vx: rnd(-160, 160), vy: rnd(-180, 40), edad: 0, vida: rnd(0.4, 0.9) });
      }
      if (f.clava && tras < 2.2) dibujarFlecha(cb, x1, y1, tan(1), f.s1, Math.min(1, (2.2 - tras) / 0.6), true);
    }
    for (var i = this.chispas.length - 1; i >= 0; i--) {
      var c = this.chispas[i]; c.edad += dt;
      if (c.edad > c.vida) { this.chispas.splice(i, 1); continue; }
      c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 260 * dt;
      punto(cl, [255, 220, 150], c.x, c.y, 4, 4, 1 - c.edad / c.vida);
    }
  };

  function dibujarFlecha(ctx, x, y, ang, s, alfa, clavada) {
    var L = 108 * s;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha = alfa;
    if (clavada) ctx.translate(L * 0.28, 0); // la punta queda dentro
    // asta
    ctx.strokeStyle = "rgba(30,18,10,.95)"; ctx.lineWidth = Math.max(1.8, 3.4 * s); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-L, 0); ctx.lineTo(-6 * s, 0); ctx.stroke();
    // filo de luz sobre el asta
    ctx.strokeStyle = "rgba(255,226,170,.55)"; ctx.lineWidth = Math.max(.6, 1 * s);
    ctx.beginPath(); ctx.moveTo(-L, -1.2 * s); ctx.lineTo(-8 * s, -1.2 * s); ctx.stroke();
    // punta de bronce
    if (!clavada) {
      ctx.fillStyle = "rgba(40,24,12,.98)";
      ctx.beginPath(); ctx.moveTo(7 * s, 0); ctx.lineTo(-12 * s, -6 * s); ctx.lineTo(-8 * s, 0); ctx.lineTo(-12 * s, 6 * s); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,214,140,.7)"; ctx.lineWidth = .8 * s; ctx.stroke();
    }
    // plumas
    ctx.fillStyle = "rgba(150,40,28,.95)";
    [-1, 1].forEach(function (d) {
      ctx.beginPath(); ctx.moveTo(-L + 2 * s, 0); ctx.lineTo(-L - 8 * s, d * 9 * s); ctx.lineTo(-L + 22 * s, d * 2 * s); ctx.lineTo(-L + 24 * s, 0); ctx.closePath(); ctx.fill();
    });
    ctx.restore();
  }

  /* ---------- arranque ---------- */
  function nombre(src) { var m = /([^\/]+)\.(webp|png|jpe?g)/i.exec(src || ""); return m ? m[1] : ""; }
  var escenas = [];
  function iniciar() {
    [].forEach.call(document.querySelectorAll(".lienzo, .lienzo-c"), function (cont) {
      var img = cont.querySelector("img.fondo"); if (!img) return;
      var cfg = ESCENAS[img.getAttribute("data-escena") || nombre(img.getAttribute("src"))]; if (!cfg) return;
      var op = {};
      if (cont.classList.contains("lienzo-c")) {
        op.desfase = parseFloat(cont.getAttribute("data-desfase") || "0");
        if (cfg.flecha && cont.hasAttribute("data-flecha")) { // sincronizar la flecha con los subtítulos
          cfg = Object.assign({}, cfg, { flecha: Object.assign({}, cfg.flecha, JSON.parse(cont.getAttribute("data-flecha"))) });
        }
      } else if (cfg.flecha && (cont.closest("main") || document).querySelector(".cine")) {
        cfg = Object.assign({}, cfg); delete cfg.flecha; // si hay escena animada, el fondo queda en calma
      }
      var e = new Escena(cont, img, cfg, op); e.cont = cont; e.visible = true;
      if (cont.classList.contains("lienzo-c") && cont.getAnimations) { var ans = cont.getAnimations(); e.anim = ans.length ? ans[0] : null; }
      escenas.push(e);
      if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { e.visible = en[0].isIntersecting; }).observe(cont);
    });
    if (!escenas.length) return;
    var ult = performance.now(), acum = 0;
    (function bucle(ahora) {
      requestAnimationFrame(bucle);
      var dt = Math.min(0.1, (ahora - ult) / 1000); ult = ahora; acum += dt;
      if (acum < 1 / 40) return; // ~40 cuadros por segundo alcanzan y ahorran batería
      for (var i = 0; i < escenas.length; i++) {
        var e = escenas[i];
        if (e.anim) { // escena animada: el reloj lo marca la animación CSS, así la flecha va con los subtítulos
          var ct = e.anim.currentTime; if (ct != null) e.t = ct / 1000 - acum;
        }
        if (e.visible) e.paso(acum); else e.t += acum;
      }
      acum = 0;
    })(ult);
  }

  /* ---------- navegación: transición entre páginas y menú ---------- */
  function marcarMenu() {
    var rama = ""; try { rama = sessionStorage.getItem("rama") || ""; } catch (x) {}
    var b = document.body.className;
    var actual = /patroclo|paris|aquiles/.exec(b); actual = actual ? actual[0] : (/inicio/.test(b) ? "" : rama);
    [].forEach.call(document.querySelectorAll("nav a"), function (a) {
      var h = a.getAttribute("href");
      a.removeAttribute("aria-current");
      if ((/^(index\.html|#n1)$/.test(h) && /inicio/.test(b)) || (actual && a.textContent.toLowerCase() === actual)) a.setAttribute("aria-current", "page");
    });
  }
  function navegacion() {
    marcarMenu();
    if (reducir) return;
    document.addEventListener("click", function (ev) {
      var a = ev.target.closest && ev.target.closest("a[href]");
      if (!a || ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.shiftKey || a.target) return;
      var h = a.getAttribute("href"); if (!/\.html$/.test(h)) return;
      ev.preventDefault(); document.body.classList.add("saliendo");
      setTimeout(function () { location.href = h; }, 480);
    });
    window.addEventListener("pageshow", function () { document.body.classList.remove("saliendo"); });
  }

  function listo() { navegacion(); if (!reducir) iniciar(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", listo); else listo();
  window.ESCENAS_AQUILES = ESCENAS;
  window.efectosAquiles = {
    marcarMenu: marcarMenu,
    reiniciar: function (raiz) { escenas.forEach(function (e) { if (raiz.contains(e.cont)) { e.t = 0; if (e.cont.getAnimations) { var a = e.cont.getAnimations(); e.anim = a.length ? a[0] : null; } e.brasas.length = 0; e.chispas.length = 0; } }); }
  };
})();
