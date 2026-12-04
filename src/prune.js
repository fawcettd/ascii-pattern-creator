// Remove the code of every pattern except the chosen one, for a smaller export.
function pruneLib(src, pattern) {
  var FN = { flat: 'makeFlat', ripple: 'makeRipple', waves: 'makeWaves', network: 'makeNetwork', flow: 'makeFlow',
    overflow: 'makeOverflow', sensors: 'makeSensors', sensornet: 'makeSensorNet', rain: 'makeRain', contours: 'makeContours', dna: 'makeDNA' };
  var GRAD = ['ridge', 'subpixel', 'mosaic', 'pixelsort', 'folds', 'bands'];
  var isGrad = GRAD.indexOf(pattern) >= 0;
  var keep = isGrad ? 'makeGradientFx' : FN[pattern];
  if (!keep) return src;
  var lines = src.split('\n');
  function removeFn(name) {
    var start = -1, i;
    for (i = 0; i < lines.length; i++) if (lines[i].indexOf('  function ' + name + '(') === 0) { start = i; break; }
    if (start < 0) return;
    var end = start;
    while (end < lines.length && lines[end] !== '  }') end++;
    var from = start;
    while (from > 0 && /^  \/\/ /.test(lines[from - 1]) && lines[from - 1].indexOf('----------') < 0) from--;
    lines.splice(from, end - from + 1);
  }
  Object.keys(FN).map(function (k) { return FN[k]; }).concat('makeGradientFx').forEach(function (n) { if (n !== keep) removeFn(n); });
  if (keep !== 'makeFlat') {
    var s = lines.indexOf('  // ---------- liquid solver (flat pattern) ----------');
    var e = lines.indexOf('  // ---------- ripples, drawing, loop ----------');
    if (s >= 0 && e > s) lines.splice(s, e - s);
  }
  var ps = -1, i2;
  for (i2 = 0; i2 < lines.length; i2++) if (lines[i2] === '  function makePattern() {') { ps = i2; break; }
  if (ps >= 0) {
    var pe = ps;
    while (pe < lines.length && lines[pe] !== '  }') pe++;
    lines.splice(ps, pe - ps + 1, '  function makePattern() {', '    return ' + keep + '(' + (isGrad ? 'patName' : '') + ');', '  }');
  }
  return lines.filter(function (l) { return !/^\s*\/\/ /.test(l) && l.trim() !== ''; }).join('\n');
}
if (typeof module !== 'undefined') module.exports = { pruneLib: pruneLib };
