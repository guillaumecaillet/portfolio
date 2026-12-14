// Grue Titan jaune, redessinée en pixel art. Coordonnées relevées sur la photo
// Wikimedia "Grue Titan jaune - Nantes - 03" (François de Dijon, CC BY-SA 3.0).
(() => {
  const out = document.getElementById('crane'), S = 1 / 5;
  if (!out) return;
  const c = document.createElement('canvas'); // dessin fin, hors écran, avant mise en gros pixels
  c.width = Math.round(1240 * S); c.height = Math.round(1796 * S);
  const g = c.getContext('2d', { willReadFrequently: true }); g.scale(S, S);
  const Y = '#e8b92c', L = '#f8d84e', D = '#b9861c', K = '#4a3a14';
  const poly = (col, ...p) => { g.fillStyle = col; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); };
  const box = (col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  const line = (col, w, ...p) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };

  // flèche en treillis : membrures + diagonales
  const top = [[150, 140], [440, 52], [620, 58], [1212, 315]];
  const yTop = x => { const i = top.findIndex(p => p[0] >= x); const [a, b] = [top[i - 1], top[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };
  const yLow = x => x < 600 ? 262 + (x - 150) * .07 : 300 + (x - 600) * .09;
  for (let x = 160; x < 1190; x += 82) {
    const n = Math.min(x + 41, 1210), m = Math.min(x + 82, 1210);
    line(D, 11, [x, yLow(x)], [n, yTop(n)], [m, yLow(m)]);
    line(D, 9, [n, yTop(n)], [n, yLow(n)]);
  }
  line(Y, 19, ...top);
  line(Y, 24, [40, 262], [600, 295], [1212, 355]);
  line(D, 9, [620, 300], [1212, 355]);
  box(Y, 1202, 310, 16, 52);
  // nacelle en bout de flèche et câbles
  line(K, 6, [670, 340], [820, 395], [960, 400], [1095, 370]);
  line(D, 9, [1095, 355], [1095, 410], [1200, 410], [1200, 355]);
  // contrepoids
  box(Y, 40, 152, 142, 108); box(L, 40, 152, 100, 85);

  // fût supérieur ajouré
  box(Y, 576, 300, 84, 260); box(D, 640, 300, 20, 260);
  for (const y of [372, 448]) box(D, 576, y, 84, 7);
  poly(Y, [398, 548], [658, 548], [640, 978], [462, 978], [402, 840]);
  poly(L, [398, 548], [450, 548], [452, 700], [480, 960], [462, 978], [402, 840]);
  poly(D, [580, 548], [658, 548], [640, 978], [590, 978]);
  poly(K, [455, 610], [478, 578], [505, 580], [520, 620], [545, 800], [575, 960], [430, 900], [425, 820]);
  poly(Y, [470, 720], [528, 725], [520, 975], [440, 955]);
  line(D, 14, [405, 805], [465, 975], [575, 850]);
  for (const y of [690, 805]) line(D, 9, [405, y], [455, y]), line(D, 9, [560, y], [650, y]);
  // couronne de rotation et pylône : relient la flèche à la cabine
  poly(Y, [455, 285], [530, 55], [560, 55], [662, 300]);
  poly(L, [455, 285], [530, 55], [545, 60], [485, 285]);
  poly(K, [505, 255], [545, 130], [610, 262]);
  line(D, 11, [480, 200], [625, 212]);
  box(D, 392, 288, 270, 46); box(Y, 380, 284, 294, 18);
  // cabine : toit débordant, façade claire, pan de droite, dessous en biais
  box(Y, 288, 334, 292, 166);
  box(L, 288, 334, 182, 166);
  poly(D, [288, 498], [470, 498], [470, 556], [398, 556]);
  box(Y, 470, 498, 110, 58);
  box(L, 276, 322, 316, 20); box(D, 276, 342, 316, 8);
  box(D, 466, 350, 10, 206);
  for (const x of [302, 344, 386, 428]) box(K, x, 396, 28, 38);
  for (const x of [498, 536]) box(K, x, 392, 18, 48);
  box(D, 288, 462, 292, 7);
  // passerelle
  box(D, 398, 978, 244, 24); line(Y, 7, [398, 945], [642, 945]);
  for (let x = 400; x <= 642; x += 40) box(Y, x, 942, 7, 40);
  // colonne cylindrique
  box(Y, 446, 1000, 154, 322); box(L, 468, 1000, 62, 322); box(D, 566, 1000, 34, 322);
  for (const y of [1062, 1150, 1236]) box(D, 446, y, 154, 7);
  // pieds : d'abord l'arrière, puis le portique avant
  poly(D, [390, 1600], [445, 1600], [470, 1775], [400, 1775]);
  poly(D, [650, 1600], [700, 1600], [705, 1740], [640, 1740]);
  poly(Y, [446, 1318], [600, 1318], [692, 1520], [716, 1600], [712, 1780], [590, 1780], [575, 1610],
    [515, 1482], [470, 1482], [400, 1610], [392, 1780], [320, 1765], [320, 1590], [338, 1470], [384, 1385]);
  poly(L, [446, 1318], [515, 1318], [508, 1478], [470, 1480], [396, 1600], [372, 1765], [322, 1760], [322, 1590], [340, 1475], [386, 1388]);
  poly(L, [552, 1390], [604, 1390], [650, 1780], [606, 1780]);
  poly(D, [668, 1560], [716, 1600], [712, 1780], [672, 1780]);
  for (const s of [[508, 1330, 508, 1478], [384, 1388, 470, 1480], [600, 1322, 515, 1482], [345, 1590, 455, 1480]]) line(D, 9, [s[0], s[1]], [s[2], s[3]]);
  box(D, 392, 1585, 190, 22);
  // semelles
  for (const [x, w] of [[312, 92], [582, 138]]) box(D, x, 1770, w, 26);

  // bords nets : on supprime l'anticrénelage pour garder le grain pixel
  g.setTransform(1, 0, 0, 1, 0, 0);
  const im = g.getImageData(0, 0, c.width, c.height), d = im.data;
  for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 90 ? 255 : 0;
  g.putImageData(im, 0, 0);

  // Rendu en gros pixels : un carré par bloc de N px, teinte variée dans la même famille.
  const N = 4, CELL = 10, cols = Math.ceil(c.width / N), rows = Math.ceil(c.height / N);
  out.width = cols * CELL; out.height = rows * CELL;
  const o = out.getContext('2d');
  const hash = n => { const x = Math.sin(n) * 43758.5453; return x - Math.floor(x); };
  const tons = {
    clair: ['#f9ea6e', '#f8d84e', '#fbf27f', '#f2cf52'],
    jaune: ['#e8b92c', '#f0c844', '#d9a938', '#f5d75a', '#e3b84a'],
    ombre: ['#b9861c', '#a87a24', '#c8902f', '#d98a45', '#9d4c35'],
    noir: ['#4a3a14', '#5a4a18', '#6b5a1c'],
  };
  const famille = (r, v) => r < 110 ? 'noir' : v > 205 ? 'clair' : v > 160 ? 'jaune' : 'ombre';
  const pixelate = () => {
    const data = g.getImageData(0, 0, c.width, c.height).data;
    o.clearRect(0, 0, out.width, out.height);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const count = {}; let n = 0;
      for (let j = y * N; j < Math.min((y + 1) * N, c.height); j++)
        for (let i = x * N; i < Math.min((x + 1) * N, c.width); i++) {
          const p = (j * c.width + i) * 4;
          if (!data[p + 3]) continue;
          const f = famille(data[p], data[p + 1]); count[f] = (count[f] || 0) + 1; n++;
        }
      if (n < 4) continue; // seuil bas pour garder le treillis fin
      const f = Object.keys(count).sort((a, b) => count[b] - count[a])[0];
      o.fillStyle = tons[f][Math.floor(hash(x * 12.9 + y * 78.2) * tons[f].length)];
      o.fillRect(x * CELL, y * CELL, CELL - 1, CELL - 1);
    }
  };
  pixelate();

  // Orientation lente : tout ce qui est au-dessus de la passerelle pivote autour du fût.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const still = document.createElement('canvas');
  still.width = c.width; still.height = c.height;
  still.getContext('2d').drawImage(c, 0, 0);
  const axis = 523 * S, cut = Math.round(942 * S);
  g.imageSmoothingEnabled = false;
  let last = 0, visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(out);
  const turn = t => {
    requestAnimationFrame(turn);
    if (!visible || t - last < 80) return; // hors écran, ou déjà redessinée (~12 images/s)
    last = t;
    const a = .45 * Math.sin(t / 2500), k = Math.cos(a), lift = Math.sin(a) * .06;
    g.clearRect(0, 0, c.width, c.height);
    g.drawImage(still, 0, cut, c.width, c.height - cut, 0, cut, c.width, c.height - cut);
    for (let x = 0; x < c.width; x++) {
      const src = Math.floor(axis + (x + .5 - axis) / k);
      if (src >= 0 && src < c.width) g.drawImage(still, src, 0, 1, cut, x, Math.round((x - axis) * lift), 1, cut);
    }
    pixelate();
  };
  requestAnimationFrame(turn);
})();
