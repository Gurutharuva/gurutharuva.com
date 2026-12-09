/* Week calendar. Reads the visitor's own date, so "today" is always right for whoever is looking. */
(function () {
  var root = document.getElementById('week-calendar');
  if (!root) return;

  /* Add courses, workshops and webinars here. Dates are fixed (YYYY-MM-DD).
     Example: { date:'2026-12-19', title:'Meta Ads masterclass', time:'10:00 am', type:'workshop' } */
  var EVENTS = [];

  var DOW = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  var MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var COLORS = { course:['#E0D45C','#131A2B'], workshop:['#131A2B','#EDEBE3'], webinar:['#BCA466','#131A2B'] };
  var off = 0;

  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function key(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function monday(d){
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
    return x;
  }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  function render(){
    var now = new Date(), todayKey = key(now);
    var start = monday(now); start.setDate(start.getDate() + off * 7);
    var end = new Date(start); end.setDate(end.getDate() + 6);
    var title = start.getMonth() === end.getMonth()
      ? MON[start.getMonth()] + ' <span>' + start.getFullYear() + '</span>'
      : MON[start.getMonth()].slice(0,3) + ' – ' + MON[end.getMonth()].slice(0,3) + ' <span>' + end.getFullYear() + '</span>';
    var count = 0, cols = '';
    for (var i = 0; i < 7; i++){
      var d = new Date(start); d.setDate(start.getDate() + i);
      var k = key(d), cls = 'wk-col' + (k === todayKey ? ' is-today' : '') + (k < todayKey ? ' is-past' : '');
      var evs = EVENTS.filter(function(e){ return e.date === k; }).map(function(e){
        count++;
        var c = COLORS[e.type] || COLORS.course;
        return '<button class="wk-ev" type="button" style="--ev:' + c[0] + ';--ev-ink:' + c[1] + '">' + esc(e.title) +
          (e.time ? '<small>' + esc(e.time) + '</small>' : '') + '</button>';
      }).join('');
      cols += '<div class="' + cls + '"><div class="wk-dow">' + DOW[i] + '</div><div class="wk-date">' + d.getDate() + '</div>' + evs + '</div>';
    }
    root.innerHTML =
      '<div class="wk-head"><h2 class="wk-title">' + title + '</h2><div class="wk-nav">' +
      '<button class="wk-btn" type="button" data-wk="-1" aria-label="Previous week">‹</button>' +
      '<button class="wk-btn" type="button" data-wk="0">Today</button>' +
      '<button class="wk-btn" type="button" data-wk="1" aria-label="Next week">›</button></div></div>' +
      '<div class="wk-grid">' + cols + '</div>' +
      (count ? '' : '<p class="wk-empty">Nothing scheduled this week.</p>');
  }

  root.addEventListener('click', function(e){
    var b = e.target.closest('[data-wk]');
    if (!b) return;
    var v = +b.getAttribute('data-wk');
    off = v === 0 ? 0 : off + v;
    render();
  });
  render();
})();
