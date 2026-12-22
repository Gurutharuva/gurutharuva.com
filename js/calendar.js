/* Week calendar. Reads the visitor's own date, so "today" is always right for whoever is looking. */
(function () {
  var root = document.getElementById('week-calendar');
  if (!root) return;

  /* Add courses, workshops and webinars here. Dates are fixed (YYYY-MM-DD).
     Weekly repeat: { weekly:3 (0=Sun..6=Sat), from:'YYYY-MM-DD', ... }
     Example: { date:'2026-12-19', title:'Meta Ads masterclass', time:'10:00 am', type:'workshop' } */
  var EVENTS = [
    { weekly:1, from:'2026-12-07', type:'webinar', access:'free', title:'ජීවිතයට මතුරමු', poster:['ජීවිතයට මතුරමු','Free Live Session'], time:'8:00 pm',
      bg:'#E0D45C', ink:'#131A2B', bd:'#131A2B', tag:'Free live session',
      desc:'A free weekly live Zoom session, every Monday evening.',
      stats:[['Every Mon','Starts'],['8:00 pm','Time'],['Free','Price']], chip:'Live on Zoom · Free',
      link:'gurutharuva.com/courses/jeewithayata-mathuramu', href:'/courses/jeewithayata-mathuramu/', btn:'View session' },
    { weekly:2, from:'2026-12-01', type:'webinar', access:'free', title:'පුංචි ව්‍යවසායකයා', poster:['පුංචි ව්‍යවසායකයා','Free Live Session'], time:'8:00 pm',
      bg:'#C40000', ink:'#FFFFFF', tag:'Free live session',
      desc:'A free weekly live Zoom session for small business owners. A new topic every week, chosen by what entrepreneurs are asking for.',
      stats:[['Every Tue','Starts'],['8:00 pm','Time'],['Free','Price']], chip:'Live on Zoom · Free',
      link:'gurutharuva.com/courses/punchi-wyawasayakaya', href:'/courses/punchi-wyawasayakaya/', btn:'View session' },
    { weekly:3, from:'2026-12-09', type:'workshop', access:'paid', title:'Meta Ads Crash Course', poster:['Meta Ads','Crash Course'], bg:'#0866FF', ink:'#FFFFFF',
      tag:'Course', desc:'A one-day, hands-on course on running profitable Facebook and Instagram ads, from your first campaign to your first sale.',
      length:'3 hours', price:'LKR 3,000', link:'gurutharuva.com/courses/meta-ads', href:'/courses/meta-ads/', btn:'View course' },
    { weekly:4, from:'2026-12-10', type:'course', access:'paid', title:'Mirror Clinic', poster:['Mirror Clinic','4-week Programme'], time:'8:00 pm',
      bg:'#E0D45C', ink:'#131A2B', bd:'#131A2B', tag:'Programme',
      desc:'A 4-week live online personal development programme: understand how you think, break limiting patterns and create change from within.',
      stats:[['Every Thu','Starts'],['8:00 pm','Time'],['Paid','Price']], chip:'Live on Zoom · Paid',
      link:'gurutharuva.com/programs/mirror-clinic', href:'/programs/mirror-clinic/', btn:'View programme' },
    { weekly:6, from:'2026-12-12', type:'course', access:'paid', title:'Business Therapy START', poster:['Business Therapy','START'], time:'8:00 pm',
      bg:'#051D31', ink:'#FFFFFF', p2y:true, tag:'Programme',
      desc:'The first stage of Business Therapy: a live programme for people who want to start a business, taught live on Zoom.',
      stats:[['Every Sat','Starts'],['8:00 pm','Time'],['Paid','Price']], chip:'Live on Zoom · Paid',
      link:'gurutharuva.com/programs/business-therapy', href:'/programs/business-therapy/', btn:'View programme' },
    { weekly:0, from:'2026-12-13', type:'course', access:'paid', title:'Business Therapy FIX', poster:['Business Therapy','FIX'], time:'8:00 pm',
      bg:'#051D31', ink:'#FFFFFF', p2y:true, tag:'Programme',
      desc:'The second stage of Business Therapy: a live programme for fixing what is not working in a business you already run.',
      stats:[['Every Sun','Starts'],['8:00 pm','Time'],['Paid','Price']], chip:'Live on Zoom · Paid',
      link:'gurutharuva.com/programs/business-therapy/fix', href:'/programs/business-therapy/fix/', btn:'View programme' }
  ];

  var DOW = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  var MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var COLORS = { course:['#E0D45C','#131A2B'], workshop:['#131A2B','#EDEBE3'], webinar:['#BCA466','#131A2B'] };
  var off = 0;
  function badge(e){ return e.access ? '<span class="wk-badge wk-badge--' + e.access + '">' + (e.access === 'free' ? 'Free' : 'Paid') + '</span>' : ''; }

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
      var evs = EVENTS.filter(function(e){ return e.weekly != null ? (d.getDay() === e.weekly && k >= (e.from || '')) : e.date === k; }).map(function(e){
        count++;
        var c = COLORS[e.type] || COLORS.course;
        if (e.poster) return '<button class="wk-ev wk-poster" type="button" data-ev="' + EVENTS.indexOf(e) + '" style="--ev:' + (e.bg || c[0]) + ';--ev-ink:' + (e.ink || c[1]) + (e.bd ? ';--bd:' + e.bd : '') + '">' +
          '<i class="wk-bars" aria-hidden="true"><b></b><b></b><b></b><b></b></i>' + badge(e) + '<span class="wk-p1"' + (/[\u0D80-\u0DFF]/.test(e.poster[0]) ? ' lang="si"' : '') + ' style="font-size:' + (e.poster[0].length > 12 ? 19 : 26) + 'px">' + esc(e.poster[0]) + '</span><span class="wk-p2' + (e.p2y ? ' wk-p2--y' : '') + '">' + esc(e.poster[1]) + '</span>' + (e.time ? '<span class="wk-p3">' + esc(e.time) + '</span>' : '') + '</button>';
        return '<button class="wk-ev" type="button" data-ev="' + EVENTS.indexOf(e) + '" style="--ev:' + (e.bg || c[0]) + ';--ev-ink:' + (e.ink || c[1]) + (e.bd ? ';--bd:' + e.bd : '') + '">' + esc(e.title) +
          (e.time ? '<small>' + esc(e.time) + '</small>' : '') + '</button>';
      }).join('');
      cols += '<div class="' + cls + '"><div class="wk-dow">' + DOW[i] + '</div><div class="wk-date">' + d.getDate() + '</div>' + evs + '</div>';
    }
    root.innerHTML =
      '<div class="wk-head"><div class="wk-tl"><h2 class="wk-title">' + title + '</h2><span class="wk-label">Programmes, courses and free sessions</span></div><div class="wk-nav">' +
      '<button class="wk-btn" type="button" data-wk="-1" aria-label="Previous week">‹</button>' +
      '<button class="wk-btn" type="button" data-wk="0">Today</button>' +
      '<button class="wk-btn" type="button" data-wk="1" aria-label="Next week">›</button></div></div>' +
      '<div class="wk-grid">' + cols + '</div>' +
      (count ? '' : '<p class="wk-empty">Nothing scheduled this week.</p>');
  }

  var pop = document.createElement('div');
  pop.className = 'wk-pop'; pop.hidden = true; document.body.appendChild(pop);
  var hideT;
  function showCard(btn){
    clearTimeout(hideT);
    var e = EVENTS[+btn.getAttribute('data-ev')], c = COLORS[e.type] || COLORS.course;
    var starts;
    if (e.weekly != null) starts = 'Every ' + ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][e.weekly];
    else { var d = e.date.split('-'), when = new Date(+d[0], +d[1] - 1, +d[2]);
      starts = DOW[(when.getDay() + 6) % 7] + ', ' + MON[when.getMonth()].slice(0,3) + ' ' + when.getDate(); }
    pop.innerHTML =
      (e.poster
        ? '<div class="wk-art wk-art--poster" style="--ev:' + (e.bg || c[0]) + ';background:' + (e.bg || c[0]) + ';color:' + (e.ink || c[1]) + (e.bd ? ';--bd:' + e.bd : '') + '"><i class="wk-bars" aria-hidden="true"><b></b><b></b><b></b><b></b></i>' + badge(e) + '<span class="wk-p1"' + (/[\u0D80-\u0DFF]/.test(e.poster[0]) ? ' lang="si"' : '') + ' style="font-size:' + (e.poster[0].length > 12 ? 26 : 38) + 'px">' + esc(e.poster[0]) + '</span><span class="wk-p2' + (e.p2y ? ' wk-p2--y' : '') + '">' + esc(e.poster[1]) + '</span><em>' + esc(e.chip || ((e.length || '') + ' · ' + (e.price || ''))) + '</em></div>'
        : '<div class="wk-art" style="background:' + (e.bg || c[0]) + ';color:' + (e.ink || c[1]) + '"><span>' + esc(e.title) + '</span></div>') +
      '<div class="wk-card" style="--ev:' + (e.bg || c[0]) + '"><p class="wk-tag">' + esc(e.tag || e.type) + '</p><h3>' + esc(e.title) + '</h3>' +
      (e.link ? '<p class="wk-link">' + esc(e.link) + '</p>' : '') +
      '<p class="wk-desc">' + esc(e.desc || '') + '</p>' +
      '<div class="wk-stats">' + (e.stats || [[starts,'Starts'],[e.length || '–','Length'],[e.price || '–','Price']]).map(function(x){ return '<div><b>' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small></div>'; }).join('') + '</div>' +
      '<a class="wk-cta" style="background:' + (e.bg || c[0]) + ';color:' + (e.ink || c[1]) + '" href="' + esc(e.href || '#') + '">' + esc(e.btn || 'View') + '</a></div>';
    pop.hidden = false;
    var r = btn.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    var x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
    var y = r.bottom + 8 + h > window.innerHeight ? r.top - h - 8 : r.bottom + 8;
    pop.style.left = (x + window.scrollX) + 'px'; pop.style.top = (Math.max(8, y) + window.scrollY) + 'px';
  }
  function hideCard(){ hideT = setTimeout(function(){ pop.hidden = true; }, 150); }
  root.addEventListener('mouseover', function(e){ var b = e.target.closest('[data-ev]'); if (b) showCard(b); });
  root.addEventListener('mouseout', function(e){ if (e.target.closest('[data-ev]')) hideCard(); });
  pop.addEventListener('mouseenter', function(){ clearTimeout(hideT); });
  pop.addEventListener('mouseleave', hideCard);
  document.addEventListener('click', function(e){ if (!e.target.closest('.wk-pop,[data-ev]')) pop.hidden = true; });
  root.addEventListener('click', function(e){ var b = e.target.closest('[data-ev]'); if (b) showCard(b); });

  root.addEventListener('click', function(e){
    var b = e.target.closest('[data-wk]');
    if (!b) return;
    var v = +b.getAttribute('data-wk');
    off = v === 0 ? 0 : off + v;
    render();
  });
  render();
})();
