document.addEventListener('DOMContentLoaded', () => {
  // Бургер-меню
  const burger = document.getElementById('burgerBtn');
  const nav = document.getElementById('navMenu');
  const overlay = document.getElementById('overlay');
  
  function toggleMenu(open) {
    nav.classList.toggle('active', open);
    overlay.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  
  if (burger) burger.addEventListener('click', () => toggleMenu(!nav.classList.contains('active')));
  if (overlay) overlay.addEventListener('click', () => toggleMenu(false));

  // Плавный скролл
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        toggleMenu(false);
      }
    });
  });

  // Кнопки "Подробнее" и "Все новости"
  document.querySelectorAll('.card .btn, .section__more .btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const target = document.getElementById(btn.closest('.card') ? 'booking' : 'news');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Слайдер
  const slides = document.querySelectorAll('.slide');
  const dotsBox = document.getElementById('dots');
  let current = 0, timer;
  
  if (slides.length > 0 && dotsBox) {
    slides.forEach((_, i) => {
      const d = document.createElement('span');
      d.className = 'dot' + (i === 0 ? ' active' : '');
      d.addEventListener('click', () => go(i));
      dotsBox.appendChild(d);
    });
    const dots = document.querySelectorAll('.dot');
    
    function go(i) {
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');
      current = (i + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current].classList.add('active');
    }
    
    document.getElementById('prevBtn')?.addEventListener('click', () => go(current - 1));
    document.getElementById('nextBtn')?.addEventListener('click', () => go(current + 1));
    
    function auto() { timer = setInterval(() => go(current + 1), 5000); }
    auto();
    
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
      sliderContainer.addEventListener('mouseenter', () => clearInterval(timer));
      sliderContainer.addEventListener('mouseleave', auto);
    }
  }

  // Календарь
    // === КАЛЕНДАРЬ (Без проверки дат) ===
  const weekDays = document.querySelectorAll('.week-day');
  const selectedDateInput = document.getElementById('selectedDate');
  
  if (weekDays.length > 0 && selectedDateInput) {
    weekDays.forEach(cell => {
      const dateStr = cell.getAttribute('data-date');
      if (!dateStr) return;

      // Вешаем обработчик клика на ВСЕ ячейки без исключения
      cell.addEventListener('click', function() {
        // 1. Убираем выделение со всех остальных
        weekDays.forEach(d => d.classList.remove('selected'));
        
        // 2. Выделяем текущую
        this.classList.add('selected');
        
        // 3. Записываем значение в скрытый input
        selectedDateInput.value = dateStr;
        
        console.log('Выбрана дата:', dateStr);
      });
    });
  }

  // Время
  const timeBtns = document.querySelectorAll('.time-btn');
  const selectedTimeInput = document.getElementById('selectedTime');
  timeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      timeBtns.forEach(x => x.classList.remove('active'));
      btn.classList.add('active');
      if (selectedTimeInput) selectedTimeInput.value = btn.dataset.time;
    });
  });

  // Валидация формы
  const form = document.getElementById('contactForm');
  const nameI = document.getElementById('name');
  const phoneI = document.getElementById('phone');
  const emailI = document.getElementById('email');
  const nameE = document.getElementById('nameError');
  const phoneE = document.getElementById('phoneError');
  const emailE = document.getElementById('emailError');
  
  function vName() {
    if (nameI.value.trim().length < 2) { nameE.textContent = 'ФИО не менее 2 символов'; nameI.parentElement.classList.add('invalid'); return false; }
    nameE.textContent = ''; nameI.parentElement.classList.remove('invalid'); return true;
  }
  function vPhone() {
    if (!/^\+?[\d\s()-]{10,}$/.test(phoneI.value.trim())) { phoneE.textContent = 'Некорректный телефон'; phoneI.parentElement.classList.add('invalid'); return false; }
    phoneE.textContent = ''; phoneI.parentElement.classList.remove('invalid'); return true;
  }
  function vEmail() {
    if (emailI.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailI.value)) { emailE.textContent = 'Неверный email'; emailI.parentElement.classList.add('invalid'); return false; }
    emailE.textContent = ''; emailI.parentElement.classList.remove('invalid'); return true;
  }
  
  [nameI, phoneI, emailI].forEach(i => i.addEventListener('blur', () => { if (i === nameI) vName(); if (i === phoneI) vPhone(); if (i === emailI) vEmail(); }));
  
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!selectedDateInput?.value) { alert('⚠️ Выберите дату'); return; }
      if (!selectedTimeInput?.value) { alert('⚠️ Выберите время'); return; }
      if (vName() && vPhone() && vEmail()) {
        const btn = document.getElementById('submitBtn');
        btn.disabled = true; btn.textContent = 'Отправка...';
        setTimeout(() => {
          document.getElementById('formStatus').innerHTML = '<div class="success">✅ Заявка отправлена!</div>';
          form.reset();
          weekDays.forEach(x => x.classList.remove('selected'));
          timeBtns.forEach(x => x.classList.remove('active'));
          btn.disabled = false; btn.textContent = 'Отправить заявку';
        }, 1500);
      }
    });
  }

  // Тёмная тема
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    if (localStorage.getItem('theme') === 'dark') { document.body.classList.add('dark'); themeBtn.textContent = '☀'; }
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const dark = document.body.classList.contains('dark');
      themeBtn.textContent = dark ? '☀' : '🌙';
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    });
  }

  // Слабовидящие
  const a11yBtn = document.getElementById('a11yBtn');
  if (a11yBtn) a11yBtn.addEventListener('click', () => { document.body.classList.toggle('a11y'); a11yBtn.classList.toggle('active'); });

  // Модалка входа
  const loginBtn = document.querySelector('.login-btn');
  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      let modal = document.getElementById('loginModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'loginModal';
        modal.className = 'modal';
        modal.innerHTML = '<div class="modal-content"><button class="modal-close">&times;</button><h3>Вход в личный кабинет</h3><input type="text" placeholder="Логин"><input type="password" placeholder="Пароль"><button class="btn" style="width:100%;margin-top:10px;">Войти</button></div>';
        document.body.appendChild(modal);
        modal.querySelector('.modal-close').addEventListener('click', () => modal.classList.remove('active'));
        modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active'); });
      }
      modal.classList.add('active');
    });
  }

  // Анимация при скролле
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.2 });
  document.querySelectorAll('.fade-on-scroll').forEach(el => io.observe(el));

  // Ленивая загрузка
  const lazy = document.querySelectorAll('.lazy');
  const ioImg = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.src = e.target.dataset.src; ioImg.unobserve(e.target); } });
  });
  lazy.forEach(img => ioImg.observe(img));

  // Параллакс
  if (window.innerWidth > 768) {
    const hero = document.getElementById('hero');
    if (hero) window.addEventListener('scroll', () => { hero.style.backgroundPosition = `center ${window.scrollY * 0.3}px`; });
  }

  // Кнопка наверх
  const toTopBtn = document.getElementById('toTopBtn');
  if (toTopBtn) toTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Маркер карты
  const mapMarker = document.getElementById('mapMarker');
  if (mapMarker) {
    mapMarker.addEventListener('click', e => { e.stopPropagation(); mapMarker.classList.toggle('active'); });
    document.addEventListener('click', e => { if (!mapMarker.contains(e.target)) mapMarker.classList.remove('active'); });
  }
});
