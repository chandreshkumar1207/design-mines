$(document).ready(function () {

    $('.menu a').click(function () {
        $('.bg-popup').fadeIn(500);
        $('.popup').stop(true, true).css({ top: '0px' });
    });

    $('.close').click(function () {
        $('.bg-popup').fadeOut(500);
        $('.popup').stop(true, true).css({ top: '-150%' });
    });

    $('.TURNKEY').click(function () {
        $('#TURNKEY').addClass('TURNKEY_add');
    });

    $('a.href_click').click(function () {
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top - 80
        }, 1000);
    });
});

$(function () {
    $(window).scroll(function () {
        var scroll = $(window).scrollTop();
        if (scroll > 50) {
            $('header').stop(true, true).css({ top: '0px' });
            $('.main--demo-5').addClass('main--demo-5_Add');
        } else {
            $('header').stop(true, true).css({ top: '-106px' });
            $('.main--demo-5').removeClass('main--demo-5_Add');
        }
    });

    $('.top_arrow').click(function () {
        $('body, html').animate({ scrollTop: '0' }, 4000);
    });
});

$(window).scroll(function () {
    var scroll = $(window).scrollTop();
    if (scroll >= 3600) {
        $(".social").addClass("darkHeader");
    } else {
        $(".social").removeClass("darkHeader");
    }
});

(function ($) {
    $(window).load(function () {
        $("#content-1").mCustomScrollbar({
            theme: "minimal"
        });
    });
})(jQuery);

$(document).ready(function () {

    $('.bgr_mn_cl').click(function () {
        $(this).toggleClass('menu_arrow_not');
        $('.global-menu').toggleClass('global-menu-add');
        $('.bragr_menu').toggleClass('bragr_menu_Add');
    });

    $('#enq').click(function () {
        $('.Offr_form_div').fadeIn();
        $("#enqresult").fadeOut();
        $('body').addClass('scroll_fixed');
    });

    $('.popup_close').click(function () {
        $('.Offr_form_div').fadeOut();
        $('body').removeClass('scroll_fixed');
    });

    if (sessionStorage.getItem('firstVisit') != 1) {
        $("#home-banner").css({ 'visibility': 'hidden' });
        sessionStorage.setItem('firstVisit', '1');
        setTimeout(function () {
            $('.Videos_bg').css({ 'opacity': '0', 'visibility': 'hidden' });
            $("#home-banner").css({ 'visibility': 'visible' });
        }, 5000);
    } else {
        $('.Videos_bg').css({ 'opacity': '0', 'visibility': 'hidden' });
    }

    $('footer a.sub_btn').click(function () {
        $('body').addClass('SubscribeDiv_Add');
    });
    $('.popup_close2').click(function () {
        $('body').removeClass('SubscribeDiv_Add');
    });

    // Smooth scroll on anchor click
    $('.href_click[href*="#"]:not([href="#"])').click(function () {
        if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
            var target = $(this.hash);
            target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
            if (target.length) {
                $('html, body').animate({
                    scrollTop: target.offset().top - 0
                }, 1000);
                return false;
            }
        }
    });
});
