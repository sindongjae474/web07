$(function(){
    $(".main>li").mouseover(function(){
        $(this).children(".sub").stop().slideDown();
    })
    $(".main>li").mouseleave(function(){
        $(this).children(".sub").stop().slideUp();
    })

    sliding();
})

var now = 0;
var tot = 2;

function sliding(){
    var imgs = $(".imgs").find("img");

    imgs.eq(2).css('display', 'none');
    imgs.eq(1).css('display', 'none');

    setInterval(function(){
        if (now == tot) now = 0;
        else now ++;

        imgs.eq(now-1).stop().fadeOut(1200);
        imgs.eq(now).stop().fadeIn(1200);
    }, 3000);
}