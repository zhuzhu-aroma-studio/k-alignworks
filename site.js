// ALIGNWORKS v2 共用互動：頁首捲動、漢堡選單、進場動畫、預約頁需求摘要
(function () {
  var header = document.querySelector('header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.mobile-menu a').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('menu-open'); });
    });
  }

  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll('.rv').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });

  // 預約頁：讀取 ?plan= 帶入方案、組需求摘要、複製、LINE 送出
  var form = document.getElementById('bookForm');
  if (!form) return;
  var planNames = {
    clarity: '經營釐清（$3,600／次）', diagnosis: '經營診斷（$12,800／案）', progress: '經營陪跑（$18,000／月）',
    start: '品牌起步（$8,800／案）', connect: '品牌整合（$15,000／案）', convert: '接單整合（$22,000 起／案）'
  };
  var params = new URLSearchParams(location.search);
  var plan = params.get('plan');
  var planBox = document.getElementById('planBox');
  if (plan && planNames[plan] && planBox) {
    planBox.style.display = 'block';
    planBox.querySelector('b').textContent = planNames[plan];
    var dir = document.getElementById('f-dir');
    if (dir && (plan === 'start' || plan === 'connect' || plan === 'convert')) dir.value = '官方 LINE／網站與系統架設';
  }
  function val(id) { var el = document.getElementById(id); return el ? (el.value || '').trim() : ''; }
  function buildSummary() {
    var lines = ['【ALIGNWORKS 諮詢申請】'];
    if (plan && planNames[plan]) lines.push('有興趣的方案：' + planNames[plan]);
    lines.push('姓名／稱呼：' + val('f-name'));
    lines.push('LINE ID：' + val('f-line'));
    if (val('f-brand')) lines.push('品牌／工作室：' + val('f-brand'));
    lines.push('主要產業：' + val('f-ind'));
    if (val('f-size')) lines.push('團隊規模：' + val('f-size'));
    lines.push('諮詢方向：' + val('f-dir'));
    lines.push('聯繫日期：' + val('f-date'));
    lines.push('聯繫時段：' + val('f-time'));
    lines.push('諮詢方式：' + val('f-mode'));
    if (val('f-start')) lines.push('希望開始：' + val('f-start'));
    if (val('f-msg')) lines.push('想先說明的問題：' + val('f-msg'));
    return lines.join('\n');
  }
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (!document.getElementById('f-agree').checked) {
      alert('請先勾選同意使用本次需求及聯絡資料進行分析與後續諮詢聯繫。');
      return;
    }
    var text = buildSummary();
    var box = document.getElementById('summaryBox');
    box.querySelector('pre').textContent = text;
    box.classList.add('show');
    document.getElementById('lineSend').href = 'https://line.me/R/msg/text/?' + encodeURIComponent(text);
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  var copyBtn = document.getElementById('copyBtn');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var t = document.querySelector('#summaryBox pre').textContent;
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { copyBtn.textContent = '已複製 ✓'; setTimeout(function () { copyBtn.textContent = '複製需求摘要'; }, 2000); });
  });
})();
