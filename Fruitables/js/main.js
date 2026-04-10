(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner(0);


    // Fixed Navbar
    $(window).scroll(function () {
        if ($(window).width() < 992) {
            if ($(this).scrollTop() > 55) {
                $('.fixed-top').addClass('shadow');
            } else {
                $('.fixed-top').removeClass('shadow');
            }
        } else {
            if ($(this).scrollTop() > 55) {
                $('.fixed-top').addClass('shadow').css('top', -55);
            } else {
                $('.fixed-top').removeClass('shadow').css('top', 0);
            }
        } 
    });

    // vegetable carousel
    $(".vegetable-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        center: false,
        dots: true,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            },
            1200:{
                items:4
            }
        }
    });


    // Modal Video
    $(document).ready(function () {
        var $videoSrc;
        $('.btn-play').click(function () {
            $videoSrc = $(this).data("src");
        });
        console.log($videoSrc);

        $('#videoModal').on('shown.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
        })

        $('#videoModal').on('hide.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc);
        })
    });

    // Auth modal toggles and validation
    var authModalEl = document.getElementById('authModal');
    if (authModalEl) {
        var authModal = new bootstrap.Modal(authModalEl);
        var authAlert = document.getElementById('authAlert');
        var loginPanel = document.getElementById('loginPanel');
        var registerPanel = document.getElementById('registerPanel');

        function showAuthMessage(message, type) {
            if (!authAlert) return;
            authAlert.className = 'alert alert-' + type;
            authAlert.textContent = message;
            authAlert.classList.remove('d-none');
        }

        function switchAuthPanel(target) {
            if (!loginPanel || !registerPanel) return;
            if (target === '#registerPanel') {
                loginPanel.classList.add('d-none');
                registerPanel.classList.remove('d-none');
            } else {
                registerPanel.classList.add('d-none');
                loginPanel.classList.remove('d-none');
            }
            if (authAlert) authAlert.classList.add('d-none');
        }

        document.querySelectorAll('.auth-switch').forEach(function (button) {
            button.addEventListener('click', function (event) {
                event.preventDefault();
                switchAuthPanel(this.getAttribute('data-target'));
            });
        });

        var loginForm = document.getElementById('loginFormElement');
        if (loginForm) {
            loginForm.addEventListener('submit', function (event) {
                var email = document.getElementById('loginEmail').value.trim();
                var password = document.getElementById('loginPassword').value.trim();
                if (!email || !password) {
                    event.preventDefault();
                    showAuthMessage('Please enter both email and password.', 'danger');
                }
            });
        }

        var registerForm = document.getElementById('registerFormElement');
        if (registerForm) {
            registerForm.addEventListener('submit', function (event) {
                var name = document.getElementById('registerName').value.trim();
                var email = document.getElementById('registerEmail').value.trim();
                var phone = document.getElementById('registerPhone').value.trim();
                var password = document.getElementById('registerPassword').value.trim();
                var confirm = document.getElementById('registerConfirmPassword').value.trim();
                if (!name || !email || !phone || !password || !confirm) {
                    event.preventDefault();
                    showAuthMessage('All fields are required for registration.', 'danger');
                    return;
                }
                if (password !== confirm) {
                    event.preventDefault();
                    showAuthMessage('Passwords do not match.', 'danger');
                }
            });
        }

        var params = new URLSearchParams(window.location.search);
        var formToOpen = params.get('form');
        var message = params.get('message');
        var status = params.get('status');
        if (formToOpen === 'register' || formToOpen === 'login') {
            switchAuthPanel(formToOpen === 'register' ? '#registerPanel' : '#loginPanel');
            authModal.show();
            if (message && status) {
                showAuthMessage(decodeURIComponent(message.replace(/\+/g, ' ')), status === 'success' ? 'success' : 'danger');
            }
            window.history.replaceState({}, document.title, window.location.pathname);
        }

        function updateNoResults(totalVisible) {
            if (typeof totalVisible !== 'boolean') {
                totalVisible = $('#shopPage .shop-product:visible').length > 0;
            }
            $('#shopNoResults').toggleClass('d-none', totalVisible);
        }

        function renderShopPagination(totalItems) {
            var currentPage = parseInt($('#shopPagination').data('page'), 10) || 1;
            var itemsPerPage = 10;
            var totalPages = Math.min(3, Math.max(1, Math.ceil(totalItems / itemsPerPage)));

            if (currentPage > totalPages) {
                currentPage = totalPages;
                $('#shopPagination').data('page', currentPage);
            }

            var paginationHtml = '<a href="#" class="rounded shop-page-nav prev">&laquo;</a>';
            for (var i = 1; i <= totalPages; i++) {
                var activeClass = i === currentPage ? ' active' : '';
                paginationHtml += '<a href="#" class="rounded shop-page-number' + activeClass + '">' + i + '</a>';
            }
            paginationHtml += '<a href="#" class="rounded shop-page-nav next">&raquo;</a>';
            $('#shopPagination').html(paginationHtml);
        }

        function filterShopProducts(resetPage) {
            if (resetPage) {
                $('#shopPagination').data('page', 1);
            }

            var selectedCategory = $('.category-filter.active').data('category') || 'all';
            var searchQuery = $('#shopSearch').val().trim().toLowerCase();
            var visibleProducts = [];

            $('#shopPage .shop-product').each(function () {
                var category = ($(this).data('category') || '').toString();
                var name = ($(this).data('name') || '').toString().toLowerCase();
                var matchesCategory = selectedCategory === 'all' || category === selectedCategory;
                var matchesSearch = searchQuery.length === 0 || name.indexOf(searchQuery) !== -1;
                var visible = matchesCategory && matchesSearch;

                if (visible) {
                    visibleProducts.push(this);
                }
                $(this).hide();
            });

            renderShopPagination(visibleProducts.length);
            updateNoResults(visibleProducts.length > 0);

            var page = parseInt($('#shopPagination').data('page'), 10) || 1;
            var start = (page - 1) * 10;
            var end = start + 10;
            visibleProducts.slice(start, end).forEach(function (product) {
                $(product).show();
            });
        }

        function updateHomeProducts() {
            var filter = $('.home-filter-btn.active').data('filter') || 'all';
            $('#homeProductGrid .home-product').each(function () {
                var category = ($(this).data('category') || '').toString();
                $(this).toggle(filter === 'all' || category === filter);
            });
        }

        $(document).on('click', '.home-filter-btn', function (event) {
            event.preventDefault();
            $('.home-filter-btn').removeClass('active');
            $(this).addClass('active');
            updateHomeProducts();
        });

        $(document).on('click', 'a[href="#"]', function (event) {
            event.preventDefault();
        });

        if ($('#shopPage').length) {
            filterShopProducts(true);

            $('#shopSearch').on('input', function () {
                filterShopProducts(true);
            });

            $(document).on('click', '.category-filter', function (event) {
                event.preventDefault();
                $('.category-filter').removeClass('active');
                $(this).addClass('active');
                filterShopProducts(true);
            });

            $(document).on('click', '#shopPagination .shop-page-number', function (event) {
                event.preventDefault();
                var page = parseInt($(this).text(), 10) || 1;
                $('#shopPagination').data('page', page);
                filterShopProducts(false);
            });

            $(document).on('click', '#shopPagination .shop-page-nav', function (event) {
                event.preventDefault();
                var currentPage = parseInt($('#shopPagination').data('page'), 10) || 1;
                var totalPages = $('#shopPagination .shop-page-number').length || 1;
                var nextPage = $(this).hasClass('next') ? currentPage + 1 : currentPage - 1;
                if (nextPage < 1) nextPage = 1;
                if (nextPage > totalPages) nextPage = totalPages;
                $('#shopPagination').data('page', nextPage);
                filterShopProducts(false);
            });
        }
        updateHomeProducts();
    }

})(jQuery);

