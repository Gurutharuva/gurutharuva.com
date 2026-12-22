/* YouTube row. Add or swap videos in VIDEOS: id = the part after v= in the YouTube link.
   tag = series label, bg/ink = tag colours, len = video length. Empty list hides the row on the site. */
(function () {
  var root = document.getElementById('yt-row');
  if (!root) return;
  var CHANNEL = 'https://www.youtube.com/@Gurutharuva';
  var VIDEOS = [
    { id:'UXWuYjG_6is', len:'25:46', tag:'Mirror Clinic · E02', bg:'#E0D45C', ink:'#131A2B', title:'ඔබ උත්සාහ කරනවා. ඒත් ජීවිතය වෙනස් වෙන්නේ නැද්ද?' },
    { id:'B9rJdknaMak', len:'32:26', tag:'Business Therapy · E02', bg:'#131A2B', ink:'#fff', title:'ඔයා හිතන තරම්, ඔයාගේ Business එක වටින්නේ නැහැ කියල ඔයා දන්නවද?' },
    { id:'EKpaCrGu6Jg', len:'16:54', tag:'Wealth Code · E02', bg:'#C40000', ink:'#fff', title:'සල්ලි හම්බු කළොත්, ලොකු අමාරුවක වැටෙනවා' }
  ];
  var holder = root.hasAttribute('data-holder');   /* preview page: show empty card holders */

  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function card(v){
    return '<a class="yt-card" href="https://www.youtube.com/watch?v=' + encodeURIComponent(v.id) + '" target="_blank" rel="noopener">' +
      '<span class="yt-thumb"><img src="https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg" alt="" loading="lazy"><span class="yt-play" aria-hidden="true"></span>' +
      (v.len ? '<span class="yt-len">' + esc(v.len) + '</span>' : '') + '</span>' +
      '<span class="yt-tag" style="background:' + esc(v.bg || '#131A2B') + ';color:' + esc(v.ink || '#fff') + '">' + esc(v.tag || 'Video') + '</span>' +
      '<span class="yt-title">' + esc(v.title) + '</span></a>';
  }
  function slot(){
    return '<div class="yt-card yt-slot"><span class="yt-thumb"><span class="yt-play" aria-hidden="true"></span><span class="yt-len">00:00</span></span>' +
      '<span class="yt-tag">Series · Episode</span><span class="yt-title">Video title goes here</span></div>';
  }
  var list = holder ? [0,1,2] : VIDEOS;
  if (!list.length) { root.hidden = true; return; }
  root.innerHTML =
    '<div class="yt-head"><h2 class="yt-h" data-si="මනස, ව්‍යාපාරය සහ ධනය ගැන videos">Videos on mind, business and wealth</h2><a class="wk-btn yt-all" href="' + CHANNEL + '" target="_blank" rel="noopener">Visit YouTube channel</a></div>' +
    '<div class="yt-grid">' + list.map(function(v){ return holder ? slot() : card(v); }).join('') + '</div>';
})();
