/* Main Js Start */

(function ($) {
  "use strict";

  $(function () {

    $(window).on("load", function () {
      $(".preloader").fadeOut();
    })

    // sidebar dropdown (delegated: sidebar items are built dynamically)
    $(document).on("click", ".has-dropdown > a", function (e) {
      e.preventDefault();
      var $submenu = $(this).next(".sidebar-submenu");
      var $parent = $(this).parent();
      if ($submenu.css("display") === "block") {
        $submenu.slideUp(200);
        $parent.removeClass("active");
      } else {
        $(".sidebar-submenu").not($submenu).slideUp(200);
        $(".has-dropdown.active").removeClass("active");
        $parent.addClass("active");
        $submenu.slideDown(200);
      }
    });

    // counter
    const targetDate = new Date("2027-06-07 00:00:00").getTime();
    function updateCountdown() {
      const now = new Date().getTime();
      const distance = targetDate - now;
      if (distance <= 0) {
        $(".countdown-days .countdown-value").text("00");
        $(".countdown-hours .countdown-value").text("00");
        $(".countdown-minutes .countdown-value").text("00");
        $(".countdown-seconds .countdown-value").text("00");
        clearInterval(timer);
        return;
      }
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      $(".countdown-days .countdown-value").text(days);
      $(".countdown-hours .countdown-value").text(String(hours).padStart(2, "0"));
      $(".countdown-minutes .countdown-value").text(String(minutes).padStart(2, "0"));
      $(".countdown-seconds .countdown-value").text(String(seconds).padStart(2, "0"));
    }
    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);




    // sticky header
    $(window).on('scroll', function () {
      if ($(window).scrollTop() >= 60) {
        $('.header').addClass('fixed-header');
      }
      else {
        $('.header').removeClass('fixed-header');
      }
    });


    // toggle show hide password (delegated)
    $(document).on("click", ".toggle-password-change", function () {
      var targetId = $(this).data("target");
      var target = $("#" + targetId);
      var icon = $(this);
      if (target.attr("type") === "password") {
        target.attr("type", "text");
        icon.removeClass("fa-eye-slash");
        icon.addClass("fa-eye");
      } else {
        target.attr("type", "password");
        icon.removeClass("fa-eye");
        icon.addClass("fa-eye-slash");
      }
    });



    // odometer init
    if ($(".odometer").length) {
      var odo = $(".odometer");
      odo.each(function () {
        $(this).appear(function () {
          var countNumber = $(this).attr("data-count");
          $(this).html(countNumber);
        });
      });
    }

    $('.popup_video').magnificPopup({
      type: 'iframe',
    });


  });



  // bg image
  $('.bg--img').css('background-image', function () {
    var bg = 'url(' + $(this).data('bg-img') + ')';
    return bg;
  });


  $('.popup_video').magnificPopup({
    type: 'iframe',
  });



  if ($('.range-input input').length > 0) {

    // price range
    const rangeInput = document.querySelectorAll(".range-input input");
    const minDisplay = document.querySelector(".price-input .input-min");
    const maxDisplay = document.querySelector(".price-input .input-max");
    const progress = document.querySelector(".sliderr .progresss");

    let priceGap = 100;

    function updateSliderUI() {
      let minValue = parseInt(rangeInput[0].value, 10);
      let maxValue = parseInt(rangeInput[1].value, 10);

      minDisplay.textContent = minValue;
      maxDisplay.textContent = maxValue;


      progress.style.left = (minValue / rangeInput[0].max) * 100 + "%";
      progress.style.right = 100 - (maxValue / rangeInput[1].max) * 100 + "%";
    }

    rangeInput.forEach(input => {
      input.addEventListener("input", e => {
        let minValue = parseInt(rangeInput[0].value, 10);
        let maxValue = parseInt(rangeInput[1].value, 10);

        if (maxValue - minValue < priceGap) {
          if (e.target.classList.contains("range-min")) {
            rangeInput[0].value = maxValue - priceGap;
          } else {
            rangeInput[1].value = minValue + priceGap;
          }
        }
        updateSliderUI();
      });
    });

    updateSliderUI();
  }




  // hero slider
  const AUTOPLAY_DELAY = 5000;

  const thumbs = document.querySelectorAll('.thumb');

  function updateUI(idx, instance) {
    document.getElementById('curNum').textContent =
      String(idx + 1).padStart(2, '0');

    const totalSlides = instance.wrapperEl.querySelectorAll(
      '.swiper-slide:not(.swiper-slide-duplicate)'
    ).length;

    document.getElementById('totNum').textContent =
      String(totalSlides).padStart(2, '0');

    thumbs.forEach(t =>
      t.classList.toggle('active', +t.dataset.index === idx)
    );
  }

  let progTimeout;
  function startProgress() {
    const fill = document.getElementById('progressFill');
    fill.style.transition = `width ${AUTOPLAY_DELAY}ms linear`;
    fill.style.width = '100%';
  }
  function resetProgress() {
    const fill = document.getElementById('progressFill');
    fill.style.transition = 'none';
    fill.style.width = '0%';
    clearTimeout(progTimeout);
    progTimeout = setTimeout(startProgress, 30);
  }

  const swiper = new Swiper('.hero-swiper', {
    loop: true,
    speed: 900,
    autoplay: { delay: AUTOPLAY_DELAY, disableOnInteraction: false },

    on: {
      init: function () {
        updateUI(this.realIndex, this);
        startProgress();
      },

      slideChange: function () {
        updateUI(this.realIndex, this);
        resetProgress();
      }
    }
  });

  // hero slider thumbnail clicks (delegated, thumbs container is static but this future-proofs added/removed thumbs)
  $(document).on('click', '.thumb', function () {
    swiper.slideToLoop(+$(this).data('index'));
  });


  const testimonialOne = new Swiper('.testimonial-slider--one', {
    loop: true,
    spaceBetween: 60,
    speed: 900,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },

    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      425: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      575: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1440: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
    },
  });

  const testimonialTwo = new Swiper('.testimonial-slider--two', {
    loop: true,
    spaceBetween: 60,
    speed: 900,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },

    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      425: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      575: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1440: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
    },
  });


  const testimonialThree = new Swiper('.testimonial-slider--three', {
    loop: true,
    spaceBetween: 60,
    speed: 900,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },

    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      425: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      575: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1440: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      1500: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
    },
  });



  const bestSellProductSliderOne = new Swiper('.best-sell-product-slider--one', {
    loop: true,
    spaceBetween: 60,
    speed: 900,

    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },

    navigation: {
      nextEl: '.best-sell-product-next',
      prevEl: '.best-sell-product-prev',
    },

    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      425: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      575: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 3.5,
        spaceBetween: 20,
      },
      1366: {
        slidesPerView: 3.5,
        spaceBetween: 20,
      },
      1440: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
      1600: {
        slidesPerView: 5.5,
        spaceBetween: 20,
      },
    },
  });


  const latestProductSliderThree = new Swiper('.latestproduct-slider--three', {
    loop: true,
    spaceBetween: 60,
    speed: 900,

    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },

    navigation: {
      nextEl: '.latestproduct-slider-next',
      prevEl: '.latestproduct-slider-prev',
    },

    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      425: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      575: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 3.5,
        spaceBetween: 20,
      },
      1440: {
        slidesPerView: 4,
        spaceBetween: 20,
      },

    },
  });

  const headphoneSliderOne = new Swiper('.headphone-slider--one', {
    loop: true,
    spaceBetween: 20,
    speed: 900,
    centeredSlides: true,

    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },

    navigation: {
      nextEl: '.best-sell-product-next',
      prevEl: '.best-sell-product-prev',
    },

    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      425: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      575: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 0,
      },
      991: {
        slidesPerView: 2,
        spaceBetween: 0,
      },
      1024: {
        slidesPerView: 2,
        spaceBetween: 0,
      },
      1366: {
        slidesPerView: 2,
        spaceBetween: 0,
      },
      1440: {
        slidesPerView: 3,
        spaceBetween: 0,
      },
    },
  });


  // On page load
  $('.category--group').each(function () {
    const $group = $(this);
    const $chevron = $group.find('.icon-chevron');
    const $wrap = $group.find('.hero-category-item--wrap');

    if ($group.hasClass('show')) {
      $chevron.removeClass('is--down').addClass('is--up');
      $wrap.css('height', 'auto');
    } else {
      $chevron.removeClass('is--up').addClass('is--down');
      $wrap.css('height', '0');
    }
  });


  // category group hide show (delegated)
  $(document).on('click', '.category--group .title--wrap', function () {
    const parent = $(this).closest('.category--group');

    parent.toggleClass('show');
    parent.find('.icon-chevron').toggleClass('is--up is--down');

    const wrap = parent.find('.hero-category-item--wrap');

    if (wrap.height() === 0) {
      let fullHeight = wrap.get(0).scrollHeight;
      wrap.css('height', fullHeight + 'px');
      setTimeout(() => {
        wrap.css('height', 'auto');
      }, 150);
    } else {
      wrap.css('height', wrap.height() + 'px');
      setTimeout(() => {
        wrap.css('height', '0');
      }, 10);
    }
  });




  // product image choose color (delegated)
  $(function () {
    const mainImg = $("#productImgSrc");

    function changeImage(newSrc) {
      mainImg.fadeOut(200, function () {
        mainImg.attr("src", newSrc).fadeIn(200);
      });
    }

    $(document).on("click", ".item-gallery__image-wrapper img", function () {
      changeImage($(this).attr("src"));
    });

    $(document).on("change", ".form-radio-input", function () {
      let selectedColor = $(this).val();
      let selectedImage = $(`.item-gallery__image-wrapper img[data-color="${selectedColor}"]`);
      if (selectedImage.length) {
        changeImage(selectedImage.attr("src"));
      }
    });
  });

  // zoom product image and move on mouse (delegated)
  $(function () {
    const mainImg = $("#productImgSrc");
    $(document).on("mousemove", ".main--thumb__preview", function (event) {
      let preview = $(this);
      let offset = preview.offset();
      let x = (event.pageX - offset.left) / preview.width() * 100;
      let y = (event.pageY - offset.top) / preview.height() * 100;

      mainImg.css("transform", `scale(2) translate(${(50 - x) / 2}%, ${(50 - y) / 2}%)`);
    });

    $(document).on("mouseleave", ".main--thumb__preview", function () {
      mainImg.css("transform", "scale(1) translate(0, 0)");
    });
  });

  // select product image (delegated)
  $(function () {
    $(document).on("click", ".item-gallery__image-wrapper", function () {
      $(".item-gallery__image-wrapper").removeClass("active");
      $(this).addClass("active");
    });
  });



  // back to top (delegated)
  $(document).on("click", "#backToTop", function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });



  // input when require
  $('input[required], textarea[required]').each(function () {
    $(this).closest('.form-group').find('label').addClass('req');
  });


  // autoPopup
  var autoPopup = function () {
    if ($(".auto-popup").length > 0) {
      let showPopup = sessionStorage.getItem("showPopup");
      if (!JSON.parse(showPopup)) {
        setTimeout(function () {
          $(".auto-popup").modal("show");
        }, 2000);
      }
    }
    $(document).on("click", ".btn-hide-popup", function () {
      sessionStorage.setItem("showPopup", true);
    });
  };
  autoPopup();

  // fav cta (delegated)
  $(document).on('click', '.fav--btn', function (e) {
    e.preventDefault();

    $(this).toggleClass('active');

    const $icon = $(this).find('.fa-heart');
    $icon.toggleClass('fa-regular fa-solid');
  });

})(jQuery);


document.addEventListener("DOMContentLoaded", () => {
  const mainMenu = document.querySelectorAll(".main-menu > li");
  const sidebarMenu = document.querySelector(".sidebar-menu-list");

  sidebarMenu.innerHTML = "";

  mainMenu.forEach(item => {
    const link = item.children[0];
    const submenu = item.querySelector(".menu--dropdown");

    const li = document.createElement("li");
    li.classList.add("sidebar-menu-list__item");

    // MENU TITLE
    const title = link.textContent.trim();

    if (submenu) {
      li.classList.add("has-dropdown");

      li.innerHTML = `
        <a href="javascript:void(0)" class="sidebar-menu-list__link">
          <span class="text">${title}</span>
        </a>
        <div class="sidebar-submenu">
          <ul class="sidebar-submenu-list"></ul>
        </div>
      `;

      const subList = li.querySelector(".sidebar-submenu-list");

      submenu.querySelectorAll("li a").forEach(subItem => {
        const subLi = document.createElement("li");
        subLi.className = "sidebar-submenu-list__item";
        subLi.innerHTML = `
          <a href="${subItem.getAttribute("href")}" class="sidebar-submenu-list__link">
            ${subItem.textContent.trim()}
          </a>
        `;
        subList.appendChild(subLi);
      });

    } else {
      li.innerHTML = `
        <a href="${link.getAttribute("href")}" class="sidebar-menu-list__link">
          <span class="text">${title}</span>
        </a>
      `;
    }

    sidebarMenu.appendChild(li);
  });
});