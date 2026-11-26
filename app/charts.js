// HomeLedger charts: hand-built SVG, no chart library.
// barChartSVG — grouped income vs spending bars for six months.
// donutSVG — category share of one month's spending, with a centre total.

function barChartSVG(months) {
  const W = 640, H = 300, padL = 46, padB = 30, padT = 14;
  const max = Math.max.apply(null, months.map(function (m) { return Math.max(m.income, m.spent); }));
  const top = Math.ceil(max / 1000) * 1000;
  const innerW = W - padL - 16, innerH = H - padT - padB;
  const groupW = innerW / months.length;
  const barW = Math.min(30, (groupW - 18) / 2);
  const y = function (v) { return padT + innerH - (v / top) * innerH; };

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Income versus spending, last six months">';
  // gridlines + y labels
  for (let g = 0; g <= 4; g++) {
    const v = (top / 4) * g, yy = y(v);
    s += '<line x1="' + padL + '" y1="' + yy + '" x2="' + (W - 16) + '" y2="' + yy + '" stroke="#e4dccb" stroke-width="1"/>';
    s += '<text x="' + (padL - 8) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="11" fill="#6b7a72">$' + (v / 1000) + 'k</text>';
  }
  months.forEach(function (m, i) {
    const cx = padL + i * groupW + groupW / 2;
    const ix = cx - barW - 3, sx = cx + 3;
    s += '<rect x="' + ix + '" y="' + y(m.income) + '" width="' + barW + '" height="' + (y(0) - y(m.income)) + '" rx="3" fill="#1d5240"><title>' + m.label + ' income ' + money0(m.income) + '</title></rect>';
    s += '<rect x="' + sx + '" y="' + y(m.spent) + '" width="' + barW + '" height="' + (y(0) - y(m.spent)) + '" rx="3" fill="#d97706"><title>' + m.label + ' spending ' + money0(m.spent) + '</title></rect>';
    s += '<text x="' + cx + '" y="' + (H - 10) + '" text-anchor="middle" font-size="12" fill="#22302a">' + m.label + '</text>';
  });
  s += '</svg>';
  return s;
}

function donutSVG(spending, total) {
  const W = 260, H = 260, cx = 130, cy = 130, r = 95, inner = 58;
  const cats = CATEGORIES.filter(function (c) { return spending[c.id] > 0; });
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Spending by category">';
  if (total <= 0) {
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#e4dccb" stroke-width="34"/>';
  } else {
    let angle = -Math.PI / 2;
    cats.forEach(function (c) {
      const frac = spending[c.id] / total;
      const a0 = angle, a1 = angle + frac * Math.PI * 2;
      angle = a1;
      const large = frac > 0.5 ? 1 : 0;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
      const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
      // A full circle needs two arcs; a single slice never reaches it here.
      s += '<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
        ' L ' + xi1.toFixed(1) + ' ' + yi1.toFixed(1) + ' A ' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + xi0.toFixed(1) + ' ' + yi0.toFixed(1) + ' Z" fill="' + c.color + '">' +
        '<title>' + c.name + ': ' + money(spending[c.id]) + ' (' + Math.round(frac * 100) + '%)</title></path>';
    });
  }
  s += '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" font-size="13" fill="#6b7a72">Spent this month</text>';
  s += '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="20" font-weight="700" fill="#14382a">' + money0(total) + '</text>';
  s += '</svg>';
  return s;
}
