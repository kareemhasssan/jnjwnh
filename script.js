(function () {
  var audio = document.getElementById('audio');
  var btn = document.getElementById('play');
  var seek = document.getElementById('seek');
  var cur = document.getElementById('cur');
  var dur = document.getElementById('dur');

  function fmt(t) {
    if (!isFinite(t)) return '0:00';
    var m = Math.floor(t / 60), s = Math.floor(t % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function paint() {
    var p = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    seek.value = p;
    seek.style.setProperty('--p', p + '%');
    cur.textContent = fmt(audio.currentTime);
  }

  btn.addEventListener('click', function () {
    if (audio.paused) { audio.play(); } else { audio.pause(); }
  });
  audio.addEventListener('play', function () { btn.classList.add('on'); btn.setAttribute('aria-label', 'إيقاف مؤقت'); });
  audio.addEventListener('pause', function () { btn.classList.remove('on'); btn.setAttribute('aria-label', 'تشغيل'); });
  audio.addEventListener('loadedmetadata', function () { dur.textContent = fmt(audio.duration); });
  audio.addEventListener('timeupdate', paint);
  audio.addEventListener('ended', function () { audio.currentTime = 0; paint(); });
  seek.addEventListener('input', function () {
    if (audio.duration) { audio.currentTime = (seek.value / 100) * audio.duration; }
    paint();
  });
})();
