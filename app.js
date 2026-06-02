// ── Scale Data ─────────────────────────────────────────────
// Each note: { name, fingering, pos }
// pos: staff position (0 = middle C, 2 = E bottom line, 4 = G, 6 = B, 8 = D, 10 = F top line)

var scales = [
  {
    name: "C Major",
    desc: "No sharps or flats",
    notes: [
      { name:"C",  fingering:"0",     pos: 0  },
      { name:"D",  fingering:"1+3",   pos: 1  },
      { name:"E",  fingering:"1+2",   pos: 2  },
      { name:"F",  fingering:"1",     pos: 3  },
      { name:"G",  fingering:"0",     pos: 4  },
      { name:"A",  fingering:"1+2",   pos: 5  },
      { name:"B",  fingering:"2",     pos: 6  },
      { name:"C",  fingering:"0",     pos: 7  },
    ]
  },
  {
    name: "F Major",
    desc: "1 flat — Bb",
    notes: [
      { name:"F",  fingering:"1",     pos: 3  },
      { name:"G",  fingering:"0",     pos: 4  },
      { name:"A",  fingering:"1+2",   pos: 5  },
      { name:"Bb", fingering:"1",     pos: 6  },
      { name:"C",  fingering:"0",     pos: 7  },
      { name:"D",  fingering:"1+3",   pos: 8  },
      { name:"E",  fingering:"1+2",   pos: 9  },
      { name:"F",  fingering:"1",     pos: 10 },
    ]
  },
  {
    name: "Bb Major",
    desc: "2 flats — Bb, Eb",
    notes: [
      { name:"Bb", fingering:"1",     pos: 6  },
      { name:"C",  fingering:"0",     pos: 7  },
      { name:"D",  fingering:"1+3",   pos: 8  },
      { name:"Eb", fingering:"2+3",   pos: 9  },
      { name:"F",  fingering:"1",     pos: 10 },
      { name:"G",  fingering:"0",     pos: 11 },
      { name:"A",  fingering:"1+2",   pos: 12 },
      { name:"Bb", fingering:"1",     pos: 13 },
    ]
  },
  {
    name: "Eb Major",
    desc: "3 flats — Bb, Eb, Ab",
    notes: [
      { name:"Eb", fingering:"2+3",   pos: 2  },
      { name:"F",  fingering:"1",     pos: 3  },
      { name:"G",  fingering:"0",     pos: 4  },
      { name:"Ab", fingering:"2+3",   pos: 5  },
      { name:"Bb", fingering:"1",     pos: 6  },
      { name:"C",  fingering:"0",     pos: 7  },
      { name:"D",  fingering:"1+3",   pos: 8  },
      { name:"Eb", fingering:"2+3",   pos: 9  },
    ]
  },
  {
    name: "Ab Major",
    desc: "4 flats — Bb, Eb, Ab, Db",
    notes: [
      { name:"Ab", fingering:"2+3",   pos: 5  },
      { name:"Bb", fingering:"1",     pos: 6  },
      { name:"C",  fingering:"0",     pos: 7  },
      { name:"Db", fingering:"1+2+3", pos: 8  },
      { name:"Eb", fingering:"2+3",   pos: 9  },
      { name:"F",  fingering:"1",     pos: 10 },
      { name:"G",  fingering:"0",     pos: 11 },
      { name:"Ab", fingering:"2+3",   pos: 12 },
    ]
  },
  {
    name: "Db Major",
    desc: "5 flats — Bb, Eb, Ab, Db, Gb",
    notes: [
      { name:"Db", fingering:"1+2+3", pos: 1  },
      { name:"Eb", fingering:"2+3",   pos: 2  },
      { name:"F",  fingering:"1",     pos: 3  },
      { name:"Gb", fingering:"2+3",   pos: 4  },
      { name:"Ab", fingering:"2+3",   pos: 5  },
      { name:"Bb", fingering:"1",     pos: 6  },
      { name:"C",  fingering:"0",     pos: 7  },
      { name:"Db", fingering:"1+2+3", pos: 8  },
    ]
  },
  {
    name: "Gb Major",
    desc: "6 flats — same as F# Major",
    notes: [
      { name:"Gb", fingering:"2+3",   pos: 4  },
      { name:"Ab", fingering:"2+3",   pos: 5  },
      { name:"Bb", fingering:"1",     pos: 6  },
      { name:"Cb", fingering:"1+2+3", pos: 7  },
      { name:"Db", fingering:"1+2+3", pos: 8  },
      { name:"Eb", fingering:"2+3",   pos: 9  },
      { name:"F",  fingering:"1",     pos: 10 },
      { name:"Gb", fingering:"2+3",   pos: 11 },
    ]
  },
  {
    name: "Cb Major",
    desc: "7 flats — same as B Major",
    notes: [
      { name:"Cb", fingering:"1+2+3", pos: 7  },
      { name:"Db", fingering:"1+2+3", pos: 8  },
      { name:"Eb", fingering:"2+3",   pos: 9  },
      { name:"Fb", fingering:"1+2",   pos: 10 },
      { name:"Gb", fingering:"2+3",   pos: 11 },
      { name:"Ab", fingering:"2+3",   pos: 12 },
      { name:"Bb", fingering:"1",     pos: 13 },
      { name:"Cb", fingering:"1+2+3", pos: 14 },
    ]
  },
  {
    name: "G Major",
    desc: "1 sharp — F#",
    notes: [
      { name:"G",  fingering:"0",     pos: 4  },
      { name:"A",  fingering:"1+2",   pos: 5  },
      { name:"B",  fingering:"2",     pos: 6  },
      { name:"C",  fingering:"0",     pos: 7  },
      { name:"D",  fingering:"1+3",   pos: 8  },
      { name:"E",  fingering:"1+2",   pos: 9  },
      { name:"F#", fingering:"2+3",   pos: 10 },
      { name:"G",  fingering:"0",     pos: 11 },
    ]
  },
  {
    name: "D Major",
    desc: "2 sharps — F#, C#",
    notes: [
      { name:"D",  fingering:"1+3",   pos: 1  },
      { name:"E",  fingering:"1+2",   pos: 2  },
      { name:"F#", fingering:"2+3",   pos: 3  },
      { name:"G",  fingering:"0",     pos: 4  },
      { name:"A",  fingering:"1+2",   pos: 5  },
      { name:"B",  fingering:"2",     pos: 6  },
      { name:"C#", fingering:"1+2",   pos: 7  },
      { name:"D",  fingering:"1+3",   pos: 8  },
    ]
  },
  {
    name: "A Major",
    desc: "3 sharps — F#, C#, G#",
    notes: [
      { name:"A",  fingering:"1+2",   pos: 5  },
      { name:"B",  fingering:"2",     pos: 6  },
      { name:"C#", fingering:"1+2",   pos: 7  },
      { name:"D",  fingering:"1+3",   pos: 8  },
      { name:"E",  fingering:"1+2",   pos: 9  },
      { name:"F#", fingering:"2+3",   pos: 10 },
      { name:"G#", fingering:"1+3",   pos: 11 },
      { name:"A",  fingering:"1+2",   pos: 12 },
    ]
  },
  {
    name: "E Major",
    desc: "4 sharps — F#, C#, G#, D#",
    notes: [
      { name:"E",  fingering:"1+2",   pos: 2  },
      { name:"F#", fingering:"2+3",   pos: 3  },
      { name:"G#", fingering:"1+3",   pos: 4  },
      { name:"A",  fingering:"1+2",   pos: 5  },
      { name:"B",  fingering:"2",     pos: 6  },
      { name:"C#", fingering:"1+2",   pos: 7  },
      { name:"D#", fingering:"1+3",   pos: 8  },
      { name:"E",  fingering:"1+2",   pos: 9  },
    ]
  },
  {
    name: "B Major",
    desc: "5 sharps — same as Cb Major",
    notes: [
      { name:"B",  fingering:"2",     pos: 6  },
      { name:"C#", fingering:"1+2",   pos: 7  },
      { name:"D#", fingering:"1+3",   pos: 8  },
      { name:"E",  fingering:"1+2",   pos: 9  },
      { name:"F#", fingering:"2+3",   pos: 10 },
      { name:"G#", fingering:"1+3",   pos: 11 },
      { name:"A#", fingering:"1+2+3", pos: 12 },
      { name:"B",  fingering:"2",     pos: 13 },
    ]
  },
  {
    name: "F# Major",
    desc: "6 sharps — same as Gb Major",
    notes: [
      { name:"F#", fingering:"2+3",   pos: 3  },
      { name:"G#", fingering:"1+3",   pos: 4  },
      { name:"A#", fingering:"1+2+3", pos: 5  },
      { name:"B",  fingering:"2",     pos: 6  },
      { name:"C#", fingering:"1+2",   pos: 7  },
      { name:"D#", fingering:"1+3",   pos: 8  },
      { name:"E#", fingering:"1+2",   pos: 9  },
      { name:"F#", fingering:"2+3",   pos: 10 },
    ]
  },
  {
    name: "C# Major",
    desc: "7 sharps — same as Db Major",
    notes: [
      { name:"C#", fingering:"1+2",   pos: 0  },
      { name:"D#", fingering:"1+3",   pos: 1  },
      { name:"E#", fingering:"1+2",   pos: 2  },
      { name:"F#", fingering:"2+3",   pos: 3  },
      { name:"G#", fingering:"1+3",   pos: 4  },
      { name:"A#", fingering:"1+2+3", pos: 5  },
      { name:"B#", fingering:"0",     pos: 6  },
      { name:"C#", fingering:"1+2",   pos: 7  },
    ]
  },
];

// ── State ─────────────────────────────────────────────────
var progress = JSON.parse(localStorage.getItem('scaleProgress')) || {};
var currentScale = 0;

function saveProgress() {
  localStorage.setItem('scaleProgress', JSON.stringify(progress));
}

function getScaleProgress(idx) {
  return progress[idx] || { count: 0, rating: 0, dates: [] };
}

// ── Draw Staff ────────────────────────────────────────────
function drawStaff(scaleIdx) {
  var scale = scales[scaleIdx];
  var svg = document.getElementById('staffSVG');
  svg.innerHTML = '';

  var W = 900;
  var staffTop = 50;
  var lineGap = 12;
  var staffLeft = 90;
  var noteSpacing = (W - staffLeft - 40) / 9;

  // SA themed colors
  var lineColor = '#4a6ab0';
  var noteColor = '#FFD700';
  var textColor = '#ffffff';
  var fingerColor = '#FFE84D';
  var ledgerColor = '#6080c0';

  // Draw 5 staff lines
  for (var i = 0; i < 5; i++) {
    var y = staffTop + i * lineGap;
    var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', 10);
    line.setAttribute('y1', y);
    line.setAttribute('x2', W - 10);
    line.setAttribute('y2', y);
    line.setAttribute('stroke', lineColor);
    line.setAttribute('stroke-width', '1.5');
    svg.appendChild(line);
  }

  // Draw treble clef (G clef)
  var clef = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  clef.setAttribute('x', '18');
  clef.setAttribute('y', staffTop + lineGap * 4 + 8);
  clef.setAttribute('font-size', '72');
  clef.setAttribute('fill', '#FFD700');
  clef.setAttribute('font-family', 'serif');
  clef.setAttribute('opacity', '0.9');
  clef.textContent = '𝄞';
  svg.appendChild(clef);

  // Convert staff position to Y coordinate
  function posToY(pos) {
    var bottomLineY = staffTop + 4 * lineGap;
    return bottomLineY - (pos - 2) * (lineGap / 2);
  }

  // Draw each note
  scale.notes.forEach(function(note, i) {
    var x = staffLeft + i * noteSpacing + noteSpacing / 2;
    var y = posToY(note.pos);
    var r = 7;

    // Ledger line below staff (middle C area)
    if (note.pos <= 1) {
      var ly = posToY(0);
      var ledger = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      ledger.setAttribute('x1', x - r - 4);
      ledger.setAttribute('y1', ly);
      ledger.setAttribute('x2', x + r + 4);
      ledger.setAttribute('y2', ly);
      ledger.setAttribute('stroke', ledgerColor);
      ledger.setAttribute('stroke-width', '1.5');
      svg.appendChild(ledger);
    }

    // Ledger lines above staff
    if (note.pos >= 11) {
      for (var lp = 12; lp <= note.pos + 1; lp += 2) {
        var lly = posToY(lp);
        var lledger = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        lledger.setAttribute('x1', x - r - 4);
        lledger.setAttribute('y1', lly);
        lledger.setAttribute('x2', x + r + 4);
        lledger.setAttribute('y2', lly);
        lledger.setAttribute('stroke', ledgerColor);
        lledger.setAttribute('stroke-width', '1.5');
        svg.appendChild(lledger);
      }
    }

    // Note head (oval)
    var ellipse = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    ellipse.setAttribute('cx', x);
    ellipse.setAttribute('cy', y);
    ellipse.setAttribute('rx', r);
    ellipse.setAttribute('ry', r * 0.72);
    ellipse.setAttribute('fill', noteColor);
    ellipse.setAttribute('transform', 'rotate(-15, ' + x + ', ' + y + ')');
    svg.appendChild(ellipse);

    // Note stem
    var stem = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    var stemDir = note.pos >= 6 ? 1 : -1;
    stem.setAttribute('x1', x + (stemDir > 0 ? -r : r));
    stem.setAttribute('y1', y);
    stem.setAttribute('x2', x + (stemDir > 0 ? -r : r));
    stem.setAttribute('y2', y + stemDir * 30);
    stem.setAttribute('stroke', noteColor);
    stem.setAttribute('stroke-width', '1.5');
    svg.appendChild(stem);

    // Fingering above note
    var fingerY = Math.min(y - 18, staffTop - 22);
    var finger = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    finger.setAttribute('x', x);
    finger.setAttribute('y', fingerY);
    finger.setAttribute('text-anchor', 'middle');
    finger.setAttribute('font-size', '11');
    finger.setAttribute('font-family', 'DM Mono, monospace');
    finger.setAttribute('fill', fingerColor);
    finger.setAttribute('font-weight', '500');
    finger.textContent = note.fingering;
    svg.appendChild(finger);

    // Note name below staff
    var nameEl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    nameEl.setAttribute('x', x);
    nameEl.setAttribute('y', staffTop + 4 * lineGap + 28);
    nameEl.setAttribute('text-anchor', 'middle');
    nameEl.setAttribute('font-size', '13');
    nameEl.setAttribute('font-family', 'Playfair Display, serif');
    nameEl.setAttribute('fill', textColor);
    nameEl.setAttribute('font-weight', '600');
    nameEl.textContent = note.name;
    svg.appendChild(nameEl);
  });

  // Fingering label top left
  var fLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  fLabel.setAttribute('x', '10');
  fLabel.setAttribute('y', staffTop - 28);
  fLabel.setAttribute('font-size', '9');
  fLabel.setAttribute('font-family', 'DM Mono, monospace');
  fLabel.setAttribute('fill', '#f0c060');
  fLabel.setAttribute('letter-spacing', '1');
  fLabel.textContent = 'VALVE FINGERINGS';
  svg.appendChild(fLabel);
}

// ── Build Sidebar ─────────────────────────────────────────
function buildSidebar() {
  var list = document.getElementById('scaleList');
  list.innerHTML = '';

  scales.forEach(function(scale, i) {
    var p = getScaleProgress(i);
    var btn = document.createElement('button');
    btn.className = 'scale-btn' + (i === currentScale ? ' active' : '');
    btn.onclick = function() { selectScale(i); };

    var stars = [1,2,3].map(function(s) {
      return '<span class="star' + (p.rating >= s ? ' filled' : '') + '">★</span>';
    }).join('');

    btn.innerHTML =
      '<span class="scale-btn-name">' + scale.name + '</span>' +
      '<div class="scale-stars">' + stars + '</div>' +
      '<span class="scale-count">' + (p.count > 0 ? p.count + 'x' : '') + '</span>';

    list.appendChild(btn);
  });
}

// ── Select Scale ──────────────────────────────────────────
function selectScale(idx) {
  currentScale = idx;
  var scale = scales[idx];
  var p = getScaleProgress(idx);

  document.getElementById('scaleTitle').innerHTML =
    scale.name.replace(' ', ' <span>') + '</span>';
  document.getElementById('scaleDesc').textContent =
    'Bb Cornet · ' + scale.desc;
  document.getElementById('practiceCount').textContent = p.count;

  updateRatingDisplay(p.rating);

  var lp = document.getElementById('lastPracticed');
  if (p.dates && p.dates.length > 0) {
    lp.textContent = 'Last: ' + p.dates[p.dates.length - 1];
  } else {
    lp.textContent = 'Not yet practiced';
  }

  drawStaff(idx);
  buildSidebar();
  renderCalendar(idx);
}

// ── Rating ────────────────────────────────────────────────
function setRating(val) {
  var p = getScaleProgress(currentScale);
  p.rating = val;
  progress[currentScale] = p;
  saveProgress();
  updateRatingDisplay(val);
  buildSidebar();
  updateStats();
  showToast(val === 3 ? '⭐ Mastered!' : val === 2 ? '👍 Getting there!' : '💪 Keep practicing!');
}

function updateRatingDisplay(rating) {
  var stars = document.querySelectorAll('.rating-star');
  stars.forEach(function(star, i) {
    star.classList.toggle('active', i < rating);
  });
}

// ── Mark Practiced ────────────────────────────────────────
function markPracticed() {
  var p = getScaleProgress(currentScale);
  p.count = (p.count || 0) + 1;
  var today = new Date().toLocaleDateString('en-GB');
  if (!p.dates) p.dates = [];
  if (!p.dates.includes(today)) p.dates.push(today);
  progress[currentScale] = p;
  saveProgress();

  document.getElementById('practiceCount').textContent = p.count;
  document.getElementById('lastPracticed').textContent = 'Last: ' + today;
  buildSidebar();
  renderCalendar(currentScale);
  updateStats();
  showToast('✓ Practice recorded! Session ' + p.count);
}

// ── Reset ─────────────────────────────────────────────────
function resetScale() {
  if (!confirm('Reset progress for ' + scales[currentScale].name + '?')) return;
  progress[currentScale] = { count: 0, rating: 0, dates: [] };
  saveProgress();
  selectScale(currentScale);
  updateStats();
  showToast('Progress reset');
}

// ── Calendar ──────────────────────────────────────────────
function renderCalendar(idx) {
  var grid = document.getElementById('calendarGrid');
  grid.innerHTML = '';
  var p = getScaleProgress(idx);
  var today = new Date();
  var todayStr = today.toLocaleDateString('en-GB');

  for (var i = 29; i >= 0; i--) {
    var d = new Date(today);
    d.setDate(d.getDate() - i);
    var dStr = d.toLocaleDateString('en-GB');
    var practiced = p.dates && p.dates.includes(dStr);
    var isToday = dStr === todayStr;

    var cell = document.createElement('div');
    cell.className = 'cal-day' + (practiced ? ' practiced' : '') + (isToday ? ' today' : '');
    cell.title = dStr + (practiced ? ' ✓' : '');
    grid.appendChild(cell);
  }
}

// ── Stats ─────────────────────────────────────────────────
function updateStats() {
  var total = 0;
  var mastered = 0;
  scales.forEach(function(s, i) {
    var p = getScaleProgress(i);
    total += (p.count || 0);
    if (p.rating === 3) mastered++;
  });
  document.getElementById('totalSessions').textContent = total;
  document.getElementById('masteredCount').textContent = mastered;
}

// ── Toast ─────────────────────────────────────────────────
function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(function() { t.classList.remove('show'); }, 2400);
}

// ── Init ──────────────────────────────────────────────────
buildSidebar();
selectScale(0);
updateStats();