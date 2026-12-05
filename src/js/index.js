import "../scss/style.scss";

(function () {
  const brandsList = document.getElementById('brandsList');
  const toggleBtn = document.getElementById('toggleBtn');
  const toggleText = toggleBtn ? toggleBtn.querySelector('.toggle-btn__text') : null;

  let brandsSwiper = null;
  let equipmentSwiper = null;
  let pricesSwiper = null;

  function initSwiper() {
    if (window.innerWidth < 768) {
      if (!brandsSwiper && document.querySelector('.brands-slider')) {
        brandsSwiper = new window.Swiper('.brands-slider', {
          direction: 'horizontal',
          loop: true,
          spaceBetween: 16,
          pagination: {
            el: '.brands-section .swiper-pagination',
            clickable: true,
          },
        });
      }

      if (!equipmentSwiper && document.querySelector('.equipment-section__slider')) {
        equipmentSwiper = new window.Swiper('.equipment-section__slider', {
          direction: 'horizontal',
          loop: true,
          spaceBetween: 16,
          pagination: {
            el: '.equipment-section .swiper-pagination',
            clickable: true,
          },
        });
      }

      if (!pricesSwiper && document.querySelector('.service-prices__slider')) {
        pricesSwiper = new window.Swiper('.service-prices__slider', {
          direction: 'horizontal',
          loop: true,
          spaceBetween: 16,
          pagination: {
            el: '.service-prices .swiper-pagination',
            clickable: true,
          },
        });
      }
    } else {
      if (brandsSwiper) {
        brandsSwiper.destroy(true, true);
        brandsSwiper = null;
      }
      if (equipmentSwiper) {
        equipmentSwiper.destroy(true, true);
        equipmentSwiper = null;
      }
      if (pricesSwiper) {
        pricesSwiper.destroy(true, true);
        pricesSwiper = null;
      }
    }
  }

  initSwiper();
  window.addEventListener('resize', initSwiper);

  if (toggleBtn && brandsList) {
    toggleBtn.addEventListener('click', function () {
      brandsList.classList.toggle('brands-list--expanded');
      toggleBtn.classList.toggle('toggle-btn--active');

      if (toggleText) {
        if (brandsList.classList.contains('brands-list--expanded')) {
          toggleText.textContent = 'Hide';
        } else {
          toggleText.textContent = 'Show All';
        }
      }
    });
  }

  const burgerBtn = document.getElementsByClassName('header__button--type--menu')[0];
  const closeBtn = document.getElementsByClassName('sidebar__button--type--burger')[0];
  const sidebar = document.getElementsByClassName('sidebar')[0];

  if (burgerBtn && sidebar) {
    burgerBtn.addEventListener('click', function () {
      sidebar.classList.add('sidebar--state--open');
    });
  }

  if (closeBtn && sidebar) {
    closeBtn.addEventListener('click', function () {
      sidebar.classList.remove('sidebar--state--open');
    });
  }
})();