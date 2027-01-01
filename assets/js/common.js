// headerのハンバーガーメニュー
$(".l-header__hamburger").click(function () {
    $(".l-header__hamburger__inner").toggleClass('open');
    $(".l-header-sp-menu").toggleClass('open');
});


// アコーディオンメニュー
// $('.l-footer-tp4__column__name').on('click', function() {
//     $(this).toggleClass('is-active');
//     $(this).next().slideToggle();
// });

// 戻るボタンのJS
document.addEventListener('DOMContentLoaded', () => {
  const floating = document.querySelector('.js-floating');
  const pagetop = document.querySelector('.js-pagetop');
  const footer = document.querySelector('.l-footer');
  if (!floating || !pagetop || !footer) return;

  const update = () => {
    // 100pxスクロールしたら表示
    floating.classList.toggle('is-show', window.scrollY >= 100);

    // フッターが画面に入った分だけ持ち上げる
    const overlap = Math.max(0, window.innerHeight - footer.getBoundingClientRect().top);
    floating.style.bottom = `${20 + overlap}px`;
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  update();

  pagetop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});