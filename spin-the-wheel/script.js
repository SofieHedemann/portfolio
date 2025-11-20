//set default degree (360*5)
var degree = 1800;
var clicks = 0;

$(document).ready(function () {

  $('.spin').click(function () {

    clicks++;

    var newDegree = degree * clicks;
    var extraDegree = Math.floor(Math.random() * 360) + 1;
    var totalDegree = newDegree + extraDegree;

    $('.wheel .sec').each(function () {
      var t = $(this);
      var c = 0;
      var n = 700;

      var interval = setInterval(function () {
        c++;

        if (c === n) {
          clearInterval(interval);
        }

        var aoY = t.offset().top;

        if (aoY < 23.89) {
          $('.spin').addClass('spin-tilt');
          setTimeout(function () {
            $('.spin').removeClass('spin-tilt');
          }, 100);
        }

      }, 10);

      $('.innerWheel').css({
        transform: 'rotate(' + totalDegree + 'deg)'
      });

    });

  });

});
