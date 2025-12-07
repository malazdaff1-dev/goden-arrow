$(document).ready(function(){
    $("header li ").on('click',function(){
        $(this).addClass('active').siblings().removeClass('active');
    })
    $(".bts button").on('click',function(){
      $(this).addClass('active').siblings().removeClass('active');
  })

    $(".icon").click(function(){
      $("#navbarid").toggleClass(" responsive");
    });
    $("button .btn").click(function(){
        
         $('.bg  span').show()   
    })
   
    $(".tabs a").click(function(){
        var myId = $(this).attr('id');
        console.log('.'+myId)
         $('body section').hide()
         $('.'+myId).fadeIn()
    })
    })
    
    $(".bts button").click(function(){
        var myClass = ($(this).attr('class'));
        if(myClass == 'all') $(".images img").show()
            else{      
        $(".images img").hide()
        $(".images ." + myClass).fadeIn()
            }
      })

      $("#learn").click(function(){
        srollToPosition($(".learn"))
      });
      $("#service").click(function(){
        srollToPosition($(".service"));
      });
      $("#bts").click(function(){
        srollToPosition($(".bts"));
      });
      $("#contact").click(function(){
        srollToPosition($(".login"));
      });
      
        $(window).scroll(function(){
          hiddeArrowUp();
        });
      
       $(".goTop").click(function(){
         srollToPosition($("html"));
       });
      //scroll to position
      function srollToPosition(position){
        $("html,body").animate({
          scrollTop:position.offset().top
        },1500);
      }
      
      function hiddeArrowUp(){
        var currentPosition = $(window).scrollTop();
        if(currentPosition < 200){
        $(".goTop").hide();
        }
        else {
          $(".goTop").show();
        }
      }

      $(".not button").click(function(){
        var myId = $(this).attr('id');
         $('.login').hide()
         $('.'+myId).fadeIn()
    })
 
    $(".moor").mouseenter(
      function(){
       $(".bg p span").css("display","block");
       $(".moor").hide()
         $(".leess").show()
      });

       $(".leess").mouseenter (
        function(){
          $(".bg p span").css("display","none");
          $(".leess").hide();
          $(".moor").show();
        });
      
  $(".lo").click(function(){
    $(".all").removeClass('active');
})
$(".de").click(function(){
  $(".all").removeClass('active');
$(".ps").click(function(){
$(".all").removeClass('active');
})

   })