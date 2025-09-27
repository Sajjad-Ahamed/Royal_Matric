/*
Author       : Tech Trek.
Template Name: Nekaton - Responsive School Template
Version      : 1.0
*/

/*=============================================
TABLE OF CONTENTS
================================================

01. PRELOADER JS
02. JQUERY STICKY MENU
03. MENU JS
04. SECTIONS BACKGROUNDS
05. BOOTSTRAP TOOLTIP
06. HOME SLIDER JS             
07. TEAM SLIDER JS
08. TESTIMONIAL SLIDER JS
09. BLOG SLIDER JS
10. SERVICE SLIDER JS
11. BLOG GALLERY SLIDER JS
12. CLIENT SLIDER JS
13. COUNTER SECTION JS
14. ACCORDION JS 
15. PORTFOLIO JS
16. VENOBOX JS
17. WOW JS

Table Of Contents end
================================================
*/

(function ($) {
	'use strict';

	jQuery(document).on('ready', function () {
		
		/* 01. PRELOADER JS */
		$(window).on('load', function () {
			function fadeOut(el) {
				el.style.opacity = 0.4;
				var last;
				var tick = function () {
					el.style.opacity = +el.style.opacity - (new Date() - last) / 600;
					last = +new Date();
					if (+el.style.opacity > 0) {
						(window.requestAnimationFrame && requestAnimationFrame(tick)) || setTimeout(tick, 100);
					} else {
						el.style.display = "none";
					}
				};
				tick();
			}
			var pagePreloaderId = document.getElementById("page-preloader");
			setTimeout(function () {
				fadeOut(pagePreloaderId)
			}, 1000);
		});


		/* 02. JQUERY STICKY MENU */
		$(".sticky-menu").sticky({
			topSpacing: 0,
			zIndex: 1100
		});


		/* 03. MENU JS */
		$('nav.navbar').meanmenu({
			meanMenuContainer: '.mainmenu-area',
			meanScreenWidth: "991"
		});

		$(window).on('scroll', function () {
			if ($(this).scrollTop() > 200) {
				$('.mainmenu-area').addClass('menu-animation');
			} else {
				$('.mainmenu-area').removeClass('menu-animation');
			}
		});


		/* 04. SECTIONS BACKGROUNDS */
		var pageSection = $("section,div");
		pageSection.each(function (indx) {
			if ($(this).attr("data-background")) {
				$(this).css("background-image", "url(" + $(this).data("background") + ")");
			}
		});


		/* 06. HOME SLIDER JS */
		$('.home-slides').owlCarousel({
			loop: true,
			autoplay: false,
			autoplayTimeout: 4000,
			dots: true,
			nav: true,
			navText: ["<i class='icofont-simple-left'></i>", "<i class='icofont-simple-right'></i>"],
			responsiveClass: true,
			responsive: {
				0: {
					items: 1,
					nav: false
				},
				600: {
					items: 1,
					nav: false
				},
				768: {
					items: 1,
					nav: true
				},
				1000: {
					items: 1,
					nav: true
				}
			}
		});


		/* 07. TEAM SLIDER JS */
		$('.team-slides').owlCarousel({
			items: 4,
			margin: 30,
			loop: true,
			autoplay: false,
			autoplayTimeout: 4000,
			nav: false,
			navText: ["<i class='icofont-long-arrow-left'></i>", "<i class='icofont-long-arrow-right'></i>"],
			dots: true,
			responsiveClass: true,
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 1
				},
				768: {
					items: 3
				},
				1000: {
					items: 4
				}
			}

		});


		/* 08. TESTIMONIAL SLIDER JS */
		$('.testimonial-wrapper').owlCarousel({
			loop: true,
			margin: 0,
			autoplay: false,
			animateIn: "fadeInDown",
			animateOut: "fadeOutDown",
			nav: false,
			navText: ["<i class='icofont-long-arrow-left'></i>", "<i class='icofont-long-arrow-right'></i>"],
			autoHeight: true,
			dots: true,
			dotsData: true,
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 1
				},
				1000: {
					items: 1
				}
			}
		});

		var owltestimonial = $('.testimonial-wrapper');
		$('.testimonial-wrapper.owl-theme .owl-dots .owl-dot').click(function () {
			owltestimonial.trigger('to.owl.carousel', [$(this).index(), 300]);
		});


		/* 09. BLOG SLIDER JS */
		$('.blog-slides').owlCarousel({
			items: 3,
			margin: 30,
			loop: true,
			autoplay: false,
			autoplayTimeout: 4000,
			nav: false,
			dots: true,
			navText: ["<i class='icofont-long-arrow-left'></i>", "<i class='icofont-long-arrow-right'></i>"],
			responsiveClass: true,
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 1
				},
				768: {
					items: 2
				},
				1000: {
					items: 3
				}
			}
		});


		/* 10. SERVICE SLIDER JS */
		$('.service-slides-wrapper').owlCarousel({
			loop: true,
			margin: 0,
			autoplay: false,
			nav: true,
			navText: ["<i class='icofont-rounded-left'></i>", "<i class='icofont-rounded-right'></i>"],
			autoHeight: true,
			dots: true,
			dotsData: true,
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 1
				},
				1000: {
					items: 1
				}
			}
		});

		var owlclass = $('.service-slides-wrapper');
		$('.service-slides-wrapper.owl-theme .owl-dots .owl-dot').click(function () {
			owlclass.trigger('to.owl.carousel', [$(this).index(), 300]);
		});


		/* 11. BLOG GALLERY SLIDER JS */
		$('.gallery-slides-wrapper').owlCarousel({
			loop: true,
			margin: 0,
			autoplay: false,
			nav: true,
			navText: ["<i class='icofont-rounded-left'></i>", "<i class='icofont-rounded-right'></i>"],
			autoHeight: true,
			dots: false,
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 1
				},
				1000: {
					items: 1
				}
			}
		});


		/* 12. CLIENT SLIDER JS */
		$('.clients-slides').owlCarousel({
			loop: true,
			margin: 30,
			autoplay: true,
			nav: false,
			autoHeight: true,
			responsiveClass: true,
			responsive: {
				0: {
					items: 1,
					dots: true
				},
				600: {
					items: 2,
					dots: true
				},
				768: {
					items: 4,
					dots: false
				},
				1000: {
					items: 5,
					dots: false
				}
			}
		});


		/* 13. COUNTER SECTION JS */
		$('#counter').on('inview', function (event, visible, visiblePartX, visiblePartY) {
			if (visible) {
				$(this).find('.timer').each(function () {
					var $this = $(this);
					$({
						Counter: 0
					}).animate({
						Counter: $this.text()
					}, {
						duration: 2000,
						easing: 'swing',
						step: function () {
							$this.text(Math.ceil(this.Counter));
						}
					});
				});
				$(this).unbind('inview');
			}
		});


		/* 14. ACCORDION JS */
		var selectIds = $('#panel1,#panel2,#panel3,#panel4,#panel5');
		$(function ($) {
			selectIds.on('show.bs.collapse hidden.bs.collapse', function () {
				$(this).prev().find('.icofont').toggleClass('icofont-minus icofont-plus');
			})
		});


		/* 15. PORTFOLIO JS */
		$(".portfolio-filter-menu ul li").click(function () {
			$(".portfolio-filter-menu ul li").removeClass("active");
			$(this).addClass("active");
			var selector = $(this).attr("data-filter");
			$(".project-list").isotope({
				filter: selector,
			});
		});

		$(".project-list").isotope();


		/* 16. VENOBOX JS */
		$('.venobox').venobox({
			titleattr: 'data-title',
			spinner: 'three-bounce',
			titlePosition: 'bottom',
			titleColor: '#fff',
			spinColor: '#fff',
			numeratio: true,
			numerationPosition: 'top',
			cb_content_loaded: function(U, V, B, P){
				try {
					var $video = $('.vbox-content').find('video').get(0) || $('#blogLocalVideo').get(0) || $('#aboutLocalVideo').get(0);
					if ($video){
						$video.play().catch(function(){ /* autoplay blocked */ });
					}
				} catch(e){}
			},
			cb_post_close: function(){
				try {
					var $video = $('.vbox-content').find('video').get(0) || $('#blogLocalVideo').get(0) || $('#aboutLocalVideo').get(0);
					if ($video){
						$video.pause();
						try { $video.currentTime = 0; } catch(e){}
					}
				} catch(e){}
			}
		});

		/* 18. SITE-WIDE POPUP (show once per visitor)
		   Inserts a Bootstrap modal with `popup_poster.jpg` and shows it only
		   the first time a visitor opens the site (uses localStorage key).
		*/

		(function(){
			// Always show site popup on homepage (index.html or root)
			var path = window.location.pathname || '';
			var isHome = (path === '/' || /index\.html$/i.test(path) || path === 'index.html');
			if (!isHome) return;
			try {
				// append modal markup once if not present
				if ($('#sitePopupModal').length === 0) {
					var modalHtml = '\n<div class="modal fade site-popup-modal" id="sitePopupModal" tabindex="-1" role="dialog" aria-hidden="true">\n  <div class="modal-dialog modal-dialog-centered" role="document">\n    <div class="modal-content" style="border-radius:8px;overflow:hidden">\n      <div class="modal-body" style="padding:0;position:relative">\n        <div class="popup-img-wrap" style="position:relative">\n          <button type="button" class="close site-popup-close" data-dismiss="modal" aria-label="Close" style="position:absolute;right:10px;top:10px;z-index:3;background:rgba(0,0,0,0.45);color:#fff;border:none;border-radius:50%;width:36px;height:36px;line-height:36px;text-align:center">&times;</button>\n          <img src="assets/img/popup_poster.jpg" alt="Announcement" style="width:100%;height:auto;display:block;max-height:calc(100vh - 120px);object-fit:contain;"/>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>\n';
					$('body').append(modalHtml);
				}

				// show modal after a tiny delay to allow layout to settle
				setTimeout(function(){
					$('#sitePopupModal').modal({backdrop: 'static', keyboard: true});
					$('#sitePopupModal').modal('show');
				}, 600);
			} catch(e){}
		})();

	});


	/* 17. WOW JS */
	new WOW().init();


})(jQuery);

// Team member Read More modal: populate from data attributes
(function($){
	'use strict';

	// append single modal template once
	var teamModalHtml = '\n<div class="modal fade team-member-modal" id="teamMemberModal" tabindex="-1" role="dialog" aria-hidden="true">\n  <div class="modal-dialog modal-lg modal-dialog-centered" role="document">\n    <div class="modal-content" style="border-radius:8px;overflow:hidden">\n      <div class="modal-body" style="padding:0">\n        <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="position:absolute;right:10px;top:10px;z-index:3;background:rgba(0,0,0,0.4);color:#fff;border:none;border-radius:50%;width:36px;height:36px;line-height:36px;text-align:center">&times;</button>\n        <div class="row no-gutters">\n          <div class="col-md-5" style="background:#f5f5f5;display:flex;align-items:center;justify-content:center;padding:20px">\n            <img src="" alt="" id="teamModalImg" style="max-width:100%;height:auto;border-radius:6px;"/>\n          </div>\n          <div class="col-md-7" style="padding:24px">\n            <h4 id="teamModalName">Name</h4>\n            <h6 id="teamModalDegree" style="color:#777;margin-bottom:12px">Degree / Qualification</h6>\n            <div id="teamModalBio" style="line-height:1.6;color:#333">Bio goes here</div>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>\n';

	$(document).ready(function(){
		if ($('body').length && $('.team-member-modal').length === 0) {
			$('body').append(teamModalHtml);
		}

		// click handler for Read More buttons
		$(document).on('click', '.team-readmore', function(e){
			e.preventDefault();
			var $btn = $(this);
			var name = $btn.data('name') || '';
			var degree = $btn.data('degree') || '';
			var bio = $btn.data('bio') || '';
			var img = $btn.data('img') || '';

			// populate modal
			$('#teamModalName').text(name);
			$('#teamModalDegree').text(degree);
			$('#teamModalBio').html(bio);
			if (img) {
				$('#teamModalImg').attr('src', img).show();
			} else {
				$('#teamModalImg').hide();
			}

			$('#teamMemberModal').modal({backdrop: 'static', keyboard: true});
			$('#teamMemberModal').modal('show');
		});
	});

})(jQuery);