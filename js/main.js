(function () {
  function ready(callback) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', callback);
      return;
    }
    callback();
  }

  function setImageSources() {
    document.querySelectorAll('img[data-src]').forEach(function (image) {
      if (!image.getAttribute('src')) {
        image.setAttribute('src', image.getAttribute('data-src'));
      }
    });
  }

  function initMobileMenu() {
    var toggle = document.querySelector('.kkv-btn-nav');
    var menu = document.querySelector('#menumobile');

    if (!toggle || !menu) {
      return;
    }

    toggle.addEventListener('click', function (event) {
      event.preventDefault();
      var isOpen = menu.classList.toggle('is-open');
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    window.addEventListener('resize', function () {
      if (window.matchMedia('(min-width: 960px)').matches) {
        menu.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function initCountdown() {
    document.querySelectorAll('[uk-countdown]').forEach(function (countdown) {
      var config = countdown.getAttribute('uk-countdown') || '';
      var match = config.match(/date\s*:\s*([^;]+)/i);

      if (!match) {
        return;
      }

      var target = new Date(match[1].trim());
      var days = countdown.querySelector('.uk-countdown-days');
      var hours = countdown.querySelector('.uk-countdown-hours');
      var minutes = countdown.querySelector('.uk-countdown-minutes');
      var seconds = countdown.querySelector('.uk-countdown-seconds');

      function render() {
        var diff = Math.max(0, target.getTime() - Date.now());
        var totalSeconds = Math.floor(diff / 1000);
        var d = Math.floor(totalSeconds / 86400);
        var h = Math.floor((totalSeconds % 86400) / 3600);
        var m = Math.floor((totalSeconds % 3600) / 60);
        var s = totalSeconds % 60;

        if (days) days.textContent = d;
        if (hours) hours.textContent = String(h).padStart(2, '0');
        if (minutes) minutes.textContent = String(m).padStart(2, '0');
        if (seconds) seconds.textContent = String(s).padStart(2, '0');
      }

      render();
      window.setInterval(render, 1000);
    });
  }

  function initSliders() {
    document.querySelectorAll('[uk-slider]').forEach(function (slider) {
      var items = Array.prototype.slice.call(slider.querySelectorAll('.uk-slider-items > li'));
      var previous = slider.querySelector('[uk-slider-item="previous"]');
      var next = slider.querySelector('[uk-slider-item="next"]');
      var current = 0;

      if (!items.length) {
        return;
      }

      slider.classList.add('vanilla-slider');

      function perView() {
        if (window.matchMedia('(min-width: 960px)').matches) return 4;
        if (window.matchMedia('(min-width: 640px)').matches) return 2;
        return 1;
      }

      function render() {
        var visible = perView();
        items.forEach(function (item, index) {
          var offset = (index - current + items.length) % items.length;
          item.classList.toggle('is-visible', offset < visible);
        });
      }

      if (previous) {
        previous.addEventListener('click', function (event) {
          event.preventDefault();
          current = (current - 1 + items.length) % items.length;
          render();
        });
      }

      if (next) {
        next.addEventListener('click', function (event) {
          event.preventDefault();
          current = (current + 1) % items.length;
          render();
        });
      }

      window.addEventListener('resize', render);
      render();
    });
  }

  function initTopLink() {
    var topLink = document.querySelector('.kkv-totop');

    if (!topLink) {
      return;
    }

    function update() {
      topLink.classList.toggle('is-visible', window.scrollY > 300);
    }

    topLink.addEventListener('click', function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  function disablePlaceholderLinks() {
    document.addEventListener('click', function (event) {
      if (!(event.target instanceof Element)) {
        return;
      }

      var link = event.target.closest('a[href="#"]');
      if (link) {
        event.preventDefault();
      }
    });
  }

  window.Toggle = function (id) {
    var input = document.getElementById(id);
    if (input && input.type === 'password') {
      input.type = 'text';
    } else if (input) {
      input.type = 'password';
    }
  };

  window.vaothi = function () {
    window.location.href = 'vao-thi.html';
  };

  ready(function () {
    setImageSources();
    initMobileMenu();
    initCountdown();
    initSliders();
    initTopLink();
    disablePlaceholderLinks();
  });
})();
