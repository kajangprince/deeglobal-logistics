//////////////////////////////13/8/2019////////////////////////// by Afolabi Oluwagbnega Sunday
$(document).ready(function() {
	function trim(s) {
            return s.replace( /^\s*/, "" ).replace( /\s*$/, "" );
        }
$('#menu-open-link').click(function(){
	   $('#menu-back-div, .sidenavdiv-in').animate({'margin-left':'0'},200);
	   $('#live-chat-div').animate({'margin-left':'-100%'},400);
	   $('#menu-list-div').animate({'margin-left':'0'},400);
	   });
	   
$('.live-chat-link-div').click(function(){
	   $('#menu-back-div, .sidenavdiv-in').animate({'margin-left':'0'},200);
	   $('#menu-list-div').animate({'margin-left':'-100%'},400);
	   $('#live-chat-div').animate({'margin-left':'0'},400);
	   });
$('.sidenavdiv-in').click(function(){
	   $('#menu-back-div, .sidenavdiv-in').animate({'margin-left':'-100%'},200);
	   $('#menu-list-div,#live-chat-div').animate({'margin-left':'-100%'},400);
	   });
		

});




//////////////////////////////////////////////////////////////////////////////////////////////////
      $(window).scroll(function() { 
    var scrollheight = $(window).scrollTop();
    if (scrollheight >= 100) {
          $(".bottom-div").css("display", "block");
          $("#back2Top").fadeIn(300).css("display", "block");
        } else {
          $(".bottom-div").css("display", "none");
        $('#back2Top').fadeOut();
        }
      });
//////////////////////////////////////////////////////////////////////////////////////////////////
      $(window).scroll(function() { 
    var scrollheight = $(window).scrollTop();
    if (scrollheight >= 100) {
          $(".header-div").css("background", "rgba(255,255,255,1)");
          $(".header-div").css("box-shadow", "0px 0px 2px 1px rgba(204,204,204,.6)");
          $(".header-div-in").css("padding-top", "0px");
          $(".name-div").fadeIn(300).html('<img src="images/name1.png" alt="vhi logo"/>'); 
          $(".header-div-in li").css("color", "rgba(54,54,54,.9)");
        } else {
          $(".header-div").css("background", "none");
          $(".header-div").css("box-shadow", "none");
          $(".header-div-in").css("padding-top", "30px");
          $(".name-div").fadeIn(300).html('<img src="images/name.png" alt="vhi logo"/>');
          $(".header-div-in li").css("color", "#FCFCFC");
          $(".header-div-in li:hover").css("color", "rgba(54,54,54,.9)");
        }
      });
//////////////////////////////////////////////////////////////////////////////////////////////////

function _back_to_top(){
        event.preventDefault();
        $("html, body").animate({ scrollTop: 0 }, "slow");
        return false;
}
//////////////////////////////////////////////////////////////////////////////////////////////////
function _usa_online_store_flyout(){
		$('.fly-out-advert').fadeIn(300);
}

function _close_window(){
		$('.fly-out-advert').fadeOut(200);
		$('#get-more-div').fadeOut(200);
}
//////////////////////////////////////////////////////////////////////////////////////////////////
function scrolltodiv(divid, margintop){
	$('html, body').animate({
	scrollTop: $("#"+divid).offset().top - margintop}, 500);
}
//////////////////////////////////////////////////////////////////////////////////////////////////
function get_contact(){
	   $('#menu-back-div, .sidenavdiv-in').animate({'margin-left':'-100%'},200);
	   $('#menu-list-div,#live-chat-div').animate({'margin-left':'-100%'},400);
	   $('#get-more-div').html('<div class="ajax-loader">loading...<br><img src="images/ajax-loader.gif"/></div>').fadeIn(5000);
		var action ='contact_panel';
			var dataString ='action='+ action;
			$.ajax({
			type: "POST",
			url: "code.php",
			data: dataString,
			cache: false,
			success: function(html){$('#get-more-div').html(html);}
			});
}
//////////////////////////////////////////////////////////////////////////////////////////////////
function live_chat(){
	   $('#menu-back-div, .sidenavdiv-in').animate({'margin-left':'-100%'},200);
	   $('#menu-list-div,#live-chat-div').animate({'margin-left':'-100%'},400);
		$('.chat-container').html('<div class="ajax-loader">loading...<br><img src="images/ajax-loader.gif"/></div>').fadeIn(500);
		var action ='live_chat';
			var dataString ='action='+ action;
			$.ajax({
			type: "POST",
			url: "code.php",
			data: dataString,
			cache: false,
			success: function(html){$('.chat-container').html(html);}
			});
}
//////////////////////////////////////////////////////////////////////////////////////////////////
function get_search(){
	   $('#menu-back-div, .sidenavdiv-in').animate({'margin-left':'-100%'},200);
	   $('#menu-list-div,#live-chat-div').animate({'margin-left':'-100%'},400);
		$('#get-more-div').html('<div class="ajax-loader">loading...<br><img src="images/ajax-loader.gif"/></div>').fadeIn(500);
		var action ='search_panel';
			var dataString ='action='+ action;
			$.ajax({
			type: "POST",
			url: "code.php",
			data: dataString,
			cache: false,
			success: function(html){$('#get-more-div').html(html);}
			});
}
//////////////////////////////////////////////////////////////////////////////////////////////////
function get_ship_cat_detail(action, ship_cat_no){
		$('#get-more-div').html('<div class="ajax-loader">loading...<br><img src="images/ajax-loader.gif"/></div>').fadeIn(500);
			var dataString ='action='+ action+'&ship_cat_no='+ ship_cat_no;
			$.ajax({
			type: "POST",
			url: "code.php",
			data: dataString,
			cache: false,
			success: function(html){$('#get-more-div').html(html);}
			});
}
//////////////////////////////////////////////////////////////////////////////////////////////////
function _global_network(){
	   $('#menu-back-div, .sidenavdiv-in').animate({'margin-left':'-100%'},200);
	   $('#menu-list-div,#live-chat-div').animate({'margin-left':'-100%'},400);
		$('#get-more-div').html('<div class="ajax-loader">loading...<br><img src="images/ajax-loader.gif"/></div>').fadeIn(500);
		var action ='global_network';
			var dataString ='action='+ action;
			$.ajax({
			type: "POST",
			url: "code.php",
			data: dataString,
			cache: false,
			success: function(html){$('#get-more-div').html(html);}
			});
}
//////////////////////////////////////////////////////////////////////////////////////////////////


function _fetch_online_store(){
			var store_cat = $('#store-cat').val();
			var searchtxt = $('#searchtxt').val();
		$('.search-content-div').html('<div class="ajax-loader">Searching...<br><img src="images/ajax-loader.gif"/></div>').fadeIn(500);
			var action='fetch_online_store';
			var dataString ='action='+ action+'&store_cat='+ store_cat+'&searchtxt='+ searchtxt;
			$.ajax({
			type: "POST",
			url: "code.php",
			data: dataString,
			cache: false,
			success: function(html){$('.search-content-div').html(html);}
			});
	}

	function _fetch_blog_list(){
			var blog_cat_id = $('#blog-cat-id').val();
			var all_search_txt = $('#all_search_txt').val();
		$('.blog-container').html('<div class="ajax-loader">loading...<br><img src="images/ajax-loader.gif"/></div>').fadeIn(500);
			var action='fetch_blog_list';
			var dataString ='action='+ action+'&blog_cat_id='+ blog_cat_id+'&all_search_txt='+ all_search_txt;
			$.ajax({
			type: "POST",
			url: "code.php",
			data: dataString,
			cache: false,
			success: function(html){$('.blog-container').html(html);}
			});
	}

function _collapse(div_id){
	$('#'+div_id).toggle('slow');
}

	function _fetch_faq_list(){
			var faq_cat_id = $('#faq-cat-id').val();
			var all_search_txt = $('#all_search_txt').val();
		$('.faq-div').html('<div class="ajax-loader">loading...<br><img src="images/ajax-loader.gif"/></div>').fadeIn(500);
			var action='fetch_faq_list';
			var dataString ='action='+ action+'&faq_cat_id='+ faq_cat_id+'&all_search_txt='+ all_search_txt;
			$.ajax({
			type: "POST",
			url: "code.php",
			data: dataString,
			cache: false,
			success: function(html){$('.faq-div').html(html);}
			});
	}











