/**
 * ====================================================================
 * BARAB - Fast Food Restaurant & Theme Master Script
 * Technology: Pure JavaScript & jQuery 3.7.1
 * Fully unminified, clean, documented, and modular for VS Code
 * ====================================================================
 */

(function ($) {
    "use strict";

    /* ================================================================
       1. WINDOW LOAD: PRELOADER & WOW.JS INITIALIZATION
       ================================================================ */
    $(window).on("load", function () {
        // Fade out preloader on complete asset load
        $(".preloader").fadeOut(500);

        // Initialize WOW.js for scroll-triggered CSS animations
        if (typeof WOW !== "undefined") {
            new WOW({
                boxClass: "wow",
                animateClass: "animated",
                offset: 0,
                mobile: false,
                live: true
            }).init();
        }
    });

    // Cancel Preloader button handler
    if ($(".preloader").length > 0) {
        $(".preloaderCls").each(function () {
            $(this).on("click", function (e) {
                e.preventDefault();
                $(".preloader").css("display", "none");
            });
        });
    }

    /* ================================================================
       2. MOBILE NAVIGATION MENU PLUGIN (Accordion + Offcanvas)
       ================================================================ */
    $.fn.thmobilemenu = function (options) {
        var opt = $.extend({
            menuToggleBtn: ".th-menu-toggle",
            bodyToggleClass: "th-body-visible",
            subMenuClass: "th-submenu",
            subMenuParent: "menu-item-has-children",
            thSubMenuParent: "th-item-has-children",
            subMenuParentToggle: "th-active",
            meanExpandClass: "th-mean-expand",
            appendElement: '<span class="th-mean-expand"></span>',
            subMenuToggleClass: "th-open",
            toggleSpeed: 400
        }, options);

        return this.each(function () {
            var $menu = $(this);

            function toggleMenu() {
                $menu.toggleClass(opt.bodyToggleClass);
                var subMenu = "." + opt.subMenuClass;
                $(subMenu).each(function () {
                    if ($(this).hasClass(opt.subMenuToggleClass)) {
                        $(this).removeClass(opt.subMenuToggleClass);
                        $(this).css("display", "none");
                        $(this).parent().removeClass(opt.subMenuParentToggle);
                    }
                });
            }

            // Setup submenus and expandable toggle arrows
            $menu.find("." + opt.subMenuParent).each(function () {
                var $sub = $(this).find("ul");
                $sub.addClass(opt.subMenuClass);
                $sub.css("display", "none");
                $(this).addClass(opt.subMenuParent);
                $(this).addClass(opt.thSubMenuParent);
                $(this).children("a").append(opt.appendElement);
            });

            // Submenu accordion expand / collapse
            var subMenuLink = "." + opt.thSubMenuParent + " > a";
            $(subMenuLink).each(function () {
                $(this).on("click", function (e) {
                    var $parent = $(this).parent();
                    var $sub = $parent.children("ul");
                    if ($sub.length > 0) {
                        e.preventDefault();
                        $parent.toggleClass(opt.subMenuParentToggle);
                        $sub.slideToggle(opt.toggleSpeed);
                        $sub.toggleClass(opt.subMenuToggleClass);
                    }
                });
            });

            // Menu toggle button click
            $(opt.menuToggleBtn).each(function () {
                $(this).on("click", function () {
                    toggleMenu();
                });
            });

            // Close when clicking outside menu container
            $menu.on("click", function (e) {
                e.stopPropagation();
                toggleMenu();
            });

            $menu.find("div").on("click", function (e) {
                e.stopPropagation();
            });
        });
    };

    $(".th-menu-wrapper").thmobilemenu();

    /* ================================================================
       MEGA MENU & NATURAL SCROLL HANDLING
       ================================================================ */
    $(".mega-menu, .allow-natural-scroll").on("wheel", function (e) {
        e.stopPropagation();
        var delta = e.originalEvent.deltaY;
        this.scrollTop += delta;
    });

    document.querySelectorAll(".allow-natural-scroll, .mega-menu, .th-mobile-menu").forEach(function (el) {
        el.addEventListener("wheel", function (e) {
            e.stopPropagation();
        }, { passive: true });
        el.addEventListener("touchmove", function (e) {
            e.stopPropagation();
        }, { passive: true });
    });


    /* ================================================================
       3. STICKY HEADER & SCROLL BEHAVIOR
       ================================================================ */
    $(window).scroll(function () {
        var scrollPos = $(this).scrollTop();
        if (scrollPos > 500) {
            $(".sticky-wrapper").addClass("sticky");
            $(".category-menu").addClass("close-category");
        } else {
            $(".sticky-wrapper").removeClass("sticky");
            $(".category-menu").removeClass("close-category");
        }
    });

    $(".menu-expand").each(function () {
        $(this).on("click", function (e) {
            e.preventDefault();
            $(".category-menu").toggleClass("open-category");
        });
    });

    /* ================================================================
       4. SMOOTH SCROLLING FOR ON-PAGE ANCHORS
       ================================================================ */
    function initSmoothScroll(targetSelector) {
        if ($(targetSelector).length > 0) {
            $(targetSelector).each(function () {
                var $links = $(this).find("a");
                $links.each(function () {
                    $(this).on("click", function (e) {
                        var href = $(this.getAttribute("href"));
                        if (href.length) {
                            e.preventDefault();
                            $("html, body").stop().animate({
                                scrollTop: href.offset().top - 10
                            }, 1000);
                        }
                    });
                });
            });
        }
    }
    initSmoothScroll(".onepage-nav");
    initSmoothScroll(".scroll-down");

    /* ================================================================
       5. CIRCULAR BACK TO TOP PROGRESS BUTTON
       ================================================================ */
    if ($(".scroll-top").length > 0) {
        var scrollTopBtn = document.querySelector(".scroll-top");
        var progressPath = document.querySelector(".scroll-top path");
        var pathLength = progressPath.getTotalLength();

        progressPath.style.transition = progressPath.style.WebkitTransition = "none";
        progressPath.style.strokeDasharray = pathLength + " " + pathLength;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = progressPath.style.WebkitTransition = "stroke-dashoffset 10ms linear";

        var updateProgress = function () {
            var scroll = $(window).scrollTop();
            var height = $(document).height() - $(window).height();
            var progress = pathLength - (scroll * pathLength / height);
            progressPath.style.strokeDashoffset = progress;
        };

        updateProgress();
        $(window).scroll(updateProgress);

        $(window).on("scroll", function () {
            if ($(this).scrollTop() > 50) {
                $(scrollTopBtn).addClass("show");
            } else {
                $(scrollTopBtn).removeClass("show");
            }
        });

        $(scrollTopBtn).on("click", function (e) {
            e.preventDefault();
            $("html, body").animate({ scrollTop: 0 }, 750);
            return false;
        });
    }

    /* ================================================================
       6. DYNAMIC DATA ATTRIBUTE PARSERS
       ================================================================ */
    // Background images
    $("[data-bg-src]").each(function () {
        var src = $(this).attr("data-bg-src");
        $(this).css("background-image", "url(" + src + ")");
        $(this).removeAttr("data-bg-src").addClass("background-image");
    });

    // Background colors
    $("[data-bg-color]").each(function () {
        var color = $(this).attr("data-bg-color");
        $(this).css("background-color", color);
        $(this).removeAttr("data-bg-color");
    });

    // Dynamic theme color overrides
    $("[data-theme-color]").each(function () {
        var color = $(this).attr("data-theme-color");
        this.style.setProperty("--theme-color", color);
        $(this).removeAttr("data-theme-color");
    });

    // Mask images for custom card shapes
    $("[data-mask-src]").each(function () {
        var mask = $(this).attr("data-mask-src");
        $(this).css({
            "mask-image": "url(" + mask + ")",
            "-webkit-mask-image": "url(" + mask + ")"
        });
        $(this).addClass("bg-mask").removeAttr("data-mask-src");
    });

    /* ================================================================
       7. SWIPER SLIDERS (Category Carousel & Testimonials)
       ================================================================ */
    if (typeof Swiper !== "undefined") {
        $(".th-slider").each(function () {
            var $slider = $(this);
            var userOptions = $slider.data("slider-options") || {};
            var $prevBtn = $slider.find(".slider-prev");
            var $nextBtn = $slider.find(".slider-next");
            var paginationEl = $slider.find(".slider-pagination").get(0);

            var defaultOptions = {
                slidesPerView: 1,
                spaceBetween: userOptions.spaceBetween || 24,
                loop: userOptions.loop !== false,
                speed: userOptions.speed || 1000,
                autoplay: userOptions.autoplay || {
                    delay: 6000,
                    disableOnInteraction: false
                },
                navigation: {
                    nextEl: $nextBtn.get(0),
                    prevEl: $prevBtn.get(0)
                },
                pagination: {
                    el: paginationEl,
                    type: userOptions.paginationType || "bullets",
                    clickable: true
                }
            };

            var finalConfig = $.extend({}, defaultOptions, userOptions);
            new Swiper($slider.get(0), finalConfig);
        });

        // External prev/next navigation arrow triggers
        $("[data-slider-prev], [data-slider-next]").on("click", function () {
            var targetSelector = $(this).data("slider-prev") || $(this).data("slider-next");
            var $target = $(targetSelector);
            if ($target.length && $target[0].swiper) {
                if ($(this).data("slider-prev")) {
                    $target[0].swiper.slidePrev();
                } else {
                    $target[0].swiper.slideNext();
                }
            }
        });
    }

    /* ================================================================
       8. POPUP MODALS: SEARCH BOX & OFFCANVAS CART
       ================================================================ */
    // Search Box Modal
    $(".searchBoxToggler").on("click", function (e) {
        e.preventDefault();
        $(".popup-search-box").addClass("show");
    });

    $(".searchClose").on("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        $(".popup-search-box").removeClass("show");
    });

    $(".popup-search-box").on("click", function (e) {
        e.stopPropagation();
        $(this).removeClass("show");
    });

    $(".popup-search-box").find("form").on("click", function (e) {
        e.stopPropagation();
    });

    // Offcanvas Shopping Cart Drawer
    function setupOffcanvasDrawer(drawerSelector, triggerSelector, closeSelector, activeClass) {
        $(triggerSelector).on("click", function (e) {
            e.preventDefault();
            $(drawerSelector).addClass(activeClass);
        });

        $(drawerSelector).on("click", function (e) {
            e.stopPropagation();
            $(drawerSelector).removeClass(activeClass);
        });

        $(drawerSelector + " > div").on("click", function (e) {
            e.stopPropagation();
            $(drawerSelector).addClass(activeClass);
        });

        $(closeSelector).on("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            $(drawerSelector).removeClass(activeClass);
        });
    }

    setupOffcanvasDrawer(".sidemenu-cart", ".sideMenuToggler", ".sideMenuCls", "show");

    /* ================================================================
       9. SHAPE MOCKUP POSITIONING
       ================================================================ */
    $.fn.shapeMockup = function () {
        $(this).each(function () {
            var $shape = $(this);
            var top = $shape.data("top");
            var right = $shape.data("right");
            var bottom = $shape.data("bottom");
            var left = $shape.data("left");

            $shape.css({
                top: top,
                right: right,
                bottom: bottom,
                left: left
            }).removeAttr("data-top data-right data-bottom data-left").parent().addClass("shape-mockup-wrap");
        });
    };

    if ($(".shape-mockup").length) {
        $(".shape-mockup").shapeMockup();
    }

    /* ================================================================
       10. DEAL OF THE DAY COUNTDOWN TIMER
       ================================================================ */
    $.fn.countdown = function () {
        $(this).each(function () {
            var $timer = $(this);
            var offerDateStr = $timer.data("offer-date");
            var offerDate = new Date(offerDateStr).getTime();

            var timerInterval = setInterval(function () {
                var now = new Date().getTime();
                var difference = offerDate - now;

                if (difference < 0) {
                    clearInterval(timerInterval);
                    $timer.addClass("expired");
                    return;
                }

                var days = Math.floor(difference / (1000 * 60 * 60 * 24));
                var hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                var minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
                var seconds = Math.floor((difference % (1000 * 60)) / 1000);

                var pad = function (num) { return num < 10 ? "0" + num : num; };

                $timer.find(".day").text(pad(days));
                $timer.find(".hour").text(pad(hours));
                $timer.find(".minute").text(pad(minutes));
                $timer.find(".seconds").text(pad(seconds));
            }, 1000);
        });
    };

    if ($(".counter-list").length) {
        $(".counter-list").countdown();
    }

    /* ================================================================
       11. PRODUCT QUANTITY COUNTERS (+ / -)
       ================================================================ */
    $(".quantity-plus").each(function () {
        $(this).on("click", function (e) {
            e.preventDefault();
            var $input = $(this).siblings(".qty-input");
            var val = parseInt($input.val(), 10);
            if (!isNaN(val)) {
                $input.val(val + 1);
            }
        });
    });

    $(".quantity-minus").each(function () {
        $(this).on("click", function (e) {
            e.preventDefault();
            var $input = $(this).siblings(".qty-input");
            var val = parseInt($input.val(), 10);
            if (!isNaN(val) && val > 1) {
                $input.val(val - 1);
            }
        });
    });

    /* ================================================================
       12. CIRCULAR TEXT LETTERING ANIMATION
       ================================================================ */
    function applyLettering(element, splitChar, classPrefix) {
        var text = element.text();
        var chars = text.split(splitChar);
        var html = "";
        chars.forEach(function (ch, idx) {
            html += '<span class="' + classPrefix + (idx + 1) + '">' + ch + '</span>';
        });
        element.empty().append(html);
    }

    if ($(".logo-animation").length) {
        $(".logo-animation").each(function () {
            applyLettering($(this), "", "char");
        });
    }

    /* ================================================================
       13. GSAP SCROLLTRIGGER ANIMATIONS & LENIS SMOOTH SCROLL
       ================================================================ */
    if (typeof gsap !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);

        var lenisInstance = null;
        var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        function initLenisSmoothScroll() {
            if (!prefersReducedMotion && window.innerWidth > 991 && typeof Lenis !== "undefined") {
                if (!lenisInstance) {
                    lenisInstance = new Lenis({ lerp: 0.07, smooth: true });
                    lenisInstance.on("scroll", ScrollTrigger.update);
                    gsap.ticker.add(function (time) {
                        if (lenisInstance) lenisInstance.raf(time * 1000);
                    });
                }
                lenisInstance.start();
            } else if (lenisInstance) {
                lenisInstance.stop();
                lenisInstance = null;
            }
        }

        initLenisSmoothScroll();
        window.addEventListener("resize", initLenisSmoothScroll);

        if (window.innerWidth > 575) {
            // Parallax scroll floating elements
            gsap.utils.toArray(".gsap-scroll-float-down").forEach(function (el) {
                gsap.to(el, {
                    y: 80,
                    ease: "none",
                    scrollTrigger: { trigger: el, start: "top 20%", end: "bottom top", scrub: 2 }
                });
            });

            gsap.utils.toArray(".gsap-scroll-float-down2").forEach(function (el) {
                gsap.to(el, {
                    y: 250,
                    ease: "none",
                    scrollTrigger: { trigger: el, start: "top 30%", end: "bottom top", scrub: 2 }
                });
            });

            gsap.utils.toArray(".gsap-scroll-float-up").forEach(function (el) {
                gsap.to(el, {
                    y: -250,
                    ease: "none",
                    scrollTrigger: { trigger: el, start: "top 100%", end: "bottom top", scrub: 2 }
                });
            });

            if (document.querySelector(".gsap-scroll-rotate")) {
                gsap.to(".gsap-scroll-rotate", {
                    rotate: 30,
                    ease: "none",
                    scrollTrigger: { trigger: ".gsap-scroll-rotate", start: "top 30%", end: "bottom top", scrub: 2 }
                });
            }

            // Hero entrance animation timeline
            var heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

            if (document.querySelector(".gsap-scale-down-fade")) {
                heroTl.from(".gsap-scale-down-fade", {
                    y: -500,
                    scale: 0,
                    opacity: 0,
                    duration: 1,
                    delay: 0.5
                });
            }

            if (document.querySelector(".gsap-scale-up-fade")) {
                heroTl.from(".gsap-scale-up-fade", {
                    y: 400,
                    scale: 0,
                    opacity: 0,
                    duration: 1,
                    delay: 0.3
                }, "<");
            }

            // Section headings animations
            document.querySelectorAll(".text-anime-style-1").forEach(function (el) {
                gsap.from(el, {
                    y: 50,
                    opacity: 0,
                    duration: 0.6,
                    ease: "power4.out",
                    scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" }
                });
            });

            document.querySelectorAll(".text-anime-style-2").forEach(function (el) {
                if (el.getAttribute("data-anime-init")) return;
                el.setAttribute("data-anime-init", "true");

                var nodes = Array.from(el.childNodes);
                var formattedHtml = "";
                nodes.forEach(function (node, nodeIdx) {
                    if (node.nodeType === Node.TEXT_NODE) {
                        // Normalize all newlines, tabs, and indentation to single spaces
                        var text = node.textContent.replace(/\s+/g, " ");
                        if (nodeIdx === 0) text = text.trimStart();
                        if (nodeIdx === nodes.length - 1) text = text.trimEnd();

                        text.split("").forEach(function (char) {
                            formattedHtml += "<span>" + (char === " " ? "&nbsp;" : char) + "</span>";
                        });
                    } else {
                        formattedHtml += node.outerHTML;
                    }
                });
                el.innerHTML = formattedHtml;

                gsap.from(el.querySelectorAll(":scope > span"), {
                    y: 20,
                    opacity: 0,
                    stagger: 0.03,
                    duration: 0.7,
                    ease: "power4.out",
                    scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" }
                });
            });

            document.querySelectorAll(".img-anime-style-1").forEach(function (el) {
                gsap.from(el, {
                    y: 80,
                    scale: 0.8,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power4.out",
                    scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" }
                });
            });
        }
    }

/* ================================================================
       INTERACTIVE SHOPPING CART SYSTEM (Add, Remove, Subtotal, Badge)
       ================================================================ */
    var rawCart = JSON.parse(localStorage.getItem("barab_cart") || "[]");
    var cartItems = rawCart.filter(function(item) {
        return item && item.title && !item.title.toLowerCase().includes("dumbbell") && !item.title.toLowerCase().includes("leather");
    });
    localStorage.setItem("barab_cart", JSON.stringify(cartItems));

    function updateCartUI() {
        var $cartList = $(".woocommerce-mini-cart");
        var $emptyMsg = $(".woocommerce-mini-cart__empty-message");
        var $totalWrap = $(".woocommerce-mini-cart__total-wrap");
        var $badges = $(".badge");

        // Update all badge counts
        $badges.text(cartItems.length);

        if (cartItems.length === 0) {
            $cartList.empty();
            $emptyMsg.show();
            $totalWrap.hide();
        } else {
            $emptyMsg.hide();
            $totalWrap.show();
            $cartList.empty();

            var subtotal = 0;
            cartItems.forEach(function (item, index) {
                var itemTotal = (parseFloat(item.price) || 0) * (item.qty || 1);
                subtotal += itemTotal;
                var li = '<li class="woocommerce-mini-cart-item mini_cart_item">' +
                    '<a href="#" class="remove remove_from_cart_button" data-index="' + index + '"><i class="far fa-times"></i></a>' +
                    '<a href="#"><img src="' + item.image + '" alt="' + item.title + '">' + item.title + '</a>' +
                    '<span class="quantity">' + (item.qty || 1) + ' &times; <span class="woocommerce-Price-amount amount"><span class="woocommerce-Price-currencySymbol">$</span>' + parseFloat(item.price).toFixed(2) + '</span></span>' +
                    '</li>';
                $cartList.append(li);
            });

            $(".subtotal-val").text(subtotal.toFixed(2));
        }

        // Also update dedicated cart.html table if present
        var $cartTable = $(".cart_table tbody");
        if ($cartTable.length > 0) {
            if (cartItems.length === 0) {
                $cartTable.html(
                    '<tr class="cart-empty-row">' +
                    '  <td colspan="6" class="text-center py-5">' +
                    '    <h4 class="mb-3">Your cart is currently empty.</h4>' +
                    '    <p class="mb-4">Looks like you haven\'t added any delicious food to your cart yet.</p>' +
                    '    <a href="index.html" class="th-btn style2">Return to Shop</a>' +
                    '  </td>' +
                    '</tr>'
                );
                $(".cart_totals, .cart-subtotal, .order-total").hide();
            } else {
                $cartTable.empty();
                var subtotalPage = 0;
                cartItems.forEach(function (item, index) {
                    var itemTotal = (parseFloat(item.price) || 0) * (item.qty || 1);
                    subtotalPage += itemTotal;
                    var row = '<tr class="cart_item">' +
                        '<td data-title="Product"><a class="cart-productimage" href="#"><img width="91" height="91" src="' + item.image + '" alt="' + item.title + '"></a></td>' +
                        '<td data-title="Name"><a class="cart-productname" href="#">' + item.title + '</a></td>' +
                        '<td data-title="Price"><span class="amount"><bdi><span>$</span>' + parseFloat(item.price).toFixed(2) + '</bdi></span></td>' +
                        '<td data-title="Quantity"><div class="quantity">' +
                        '<button class="quantity-minus qty-btn cart-qty-minus" data-index="' + index + '"><i class="far fa-minus"></i></button>' +
                        '<input type="number" class="qty-input" value="' + (item.qty || 1) + '" min="1" max="99" readonly>' +
                        '<button class="quantity-plus qty-btn cart-qty-plus" data-index="' + index + '"><i class="far fa-plus"></i></button>' +
                        '</div></td>' +
                        '<td data-title="Total"><span class="amount"><bdi><span>$</span>' + itemTotal.toFixed(2) + '</bdi></span></td>' +
                        '<td data-title="Remove"><a href="#" class="remove remove_from_cart_button" data-index="' + index + '"><i class="fal fa-trash-alt"></i></a></td>' +
                        '</tr>';
                    $cartTable.append(row);
                });
                $(".cart_totals, .cart-subtotal, .order-total").show();
                $(".cart-subtotal .amount, .order-total .amount").html('<bdi><span>$</span>' + subtotalPage.toFixed(2) + '</bdi>');
            }
        }

        // Save to localStorage
        localStorage.setItem("barab_cart", JSON.stringify(cartItems));
    }

    // Initialize Cart on Load
    updateCartUI();

    // Remove Item from Cart
    $(document).on("click", ".remove_from_cart_button", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var idx = $(this).data("index");
        if (typeof idx !== "undefined" && idx >= 0 && idx < cartItems.length) {
            cartItems.splice(idx, 1);
            updateCartUI();
        }
    });

    // Cart Quantity Plus / Minus in cart page
    $(document).on("click", ".cart-qty-plus", function (e) {
        e.preventDefault();
        var idx = $(this).data("index");
        if (typeof idx !== "undefined" && idx >= 0 && idx < cartItems.length) {
            cartItems[idx].qty = (cartItems[idx].qty || 1) + 1;
            updateCartUI();
        }
    });

    $(document).on("click", ".cart-qty-minus", function (e) {
        e.preventDefault();
        var idx = $(this).data("index");
        if (typeof idx !== "undefined" && idx >= 0 && idx < cartItems.length) {
            if ((cartItems[idx].qty || 1) > 1) {
                cartItems[idx].qty -= 1;
            } else {
                cartItems.splice(idx, 1);
            }
            updateCartUI();
        }
    });

    // Add Item to Cart when clicking food card cart buttons
    $(document).on("click", ".food-card-1 .actions a[href*='cart'], .add_to_cart_button, .food-card-1 .fa-cart-plus", function (e) {
        e.preventDefault();
        e.stopPropagation();

        var $card = $(this).closest(".food-card-1, .product, .category-card");
        var title = $card.find(".box-title, h3, h4 a").first().text().trim() || "Delicious Food";
        var priceText = $card.find(".price, .woocommerce-Price-amount").first().text().replace(/[^0-9.]/g, "") || "25.00";
        var imageSrc = $card.find("img").first().attr("src") || "assets/img/food/food-1-1.png";

        var existing = cartItems.find(function (item) { return item.title === title; });
        if (existing) {
            existing.qty = (existing.qty || 1) + 1;
        } else {
            cartItems.push({
                title: title,
                price: parseFloat(priceText) || 25.00,
                image: imageSrc,
                qty: 1
            });
        }

        updateCartUI();

        // Smoothly open the cart sidebar so user sees the added item
        $(".sidemenu-cart").addClass("show");
    });

})(jQuery);