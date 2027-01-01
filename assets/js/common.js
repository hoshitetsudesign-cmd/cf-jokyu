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