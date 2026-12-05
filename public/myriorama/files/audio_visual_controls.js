var _____WB$wombat$assign$function_____=function(name){return (globalThis._wb_wombat && globalThis._wb_wombat.local_init && globalThis._wb_wombat.local_init(name))||globalThis[name];};if(!globalThis.__WB_pmw){globalThis.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opener = _____WB$wombat$assign$function_____("opener");
var audio = $('#audio')[0];
$('#sound-mute').click(function (e)
{
    e = e || window.event;
    audio.muted = !audio.muted;
    if (audio.muted)
        $('#sound-mute').text('UNMUTE');
    else {
        $('#sound-mute').text('MUTE');
        audio.play();
    }
    e.preventDefault();
});

var slideLayer = function(layer, currentPos, speed) {
    let x = currentPos * speed;
    if ($(layer).position().left + x > window.innerWidth) {
        $('layer').css({ left: (-$('layer').width() - x) });
    }
    return 'translate3d(' + x + 'px, 0, 0)';
}
setInterval(function() {
    var currentPos = audio.currentTime / audio.duration;
    $('.about').css('transform', function(){ return slideLayer(this, currentPos, (window.innerWidth - $(this).width())/3) ; });
    $('.title').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.river').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.my1').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.my2').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.my3').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.my4').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.my5').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.my6').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.my7').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth); });
    $('.my8').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.my10').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.my12').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.my13').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.my14').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth / 2); });
    $('.my15').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
    $('.my16').css('transform', function(){ return slideLayer(this, currentPos, window.innerWidth - $(this).width()); });
}, 5000);
}