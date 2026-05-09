// ==================== السلة المشتركة ====================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const countSpan = document.getElementById('cartCount');
  if (countSpan) {
    countSpan.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
  }
}

function addToCart(id, name, price, img = '') {
  let existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id, name, price, quantity: 1, img });
  }
  saveCart();
  Swal.fire({
    icon: 'success',
    title: 'تمت الإضافة!',
    text: `${name} أضيف إلى سلة التسوق`,
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 1500
  });
}

// ==================== تسجيل الدخول وإدارة المستخدم ====================
let currentUser = localStorage.getItem('currentUser') || null;

function updateUserUI() {
  const nameSpan = document.getElementById('userNameDisplay');
  const userIcon = document.getElementById('userIcon');
  if (currentUser && nameSpan && userIcon) {
    nameSpan.style.display = 'inline';
    nameSpan.innerText = `مرحباً ${currentUser}`;
    userIcon.style.display = 'none';
  } else if (nameSpan && userIcon) {
    nameSpan.style.display = 'none';
    userIcon.style.display = 'flex';
  }
}

function login(username) {
  currentUser = username;
  localStorage.setItem('currentUser', username);
  updateUserUI();
  Swal.fire({
    icon: 'success',
    title: 'تم تسجيل الدخول',
    text: `مرحباً ${username}`,
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 2000
  });
  const loginModal = document.getElementById('loginModal');
  if (loginModal) loginModal.style.display = 'none';
  const loginForm = document.getElementById('loginForm');
  if (loginForm) loginForm.reset();
}

function logout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  updateUserUI();
  Swal.fire({
    icon: 'info',
    title: 'تم تسجيل الخروج',
    text: 'نتمنى رؤيتك مرة أخرى',
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 2000
  });
}

// ==================== ربط الأحداث ====================
document.addEventListener('DOMContentLoaded', () => {
  // أيقونة المستخدم
  const userIcon = document.getElementById('userIcon');
  if (userIcon) {
    userIcon.addEventListener('click', (e) => {
      e.preventDefault();
      if (currentUser) {
        Swal.fire({
          title: 'تسجيل الخروج',
          text: `هل تريد تسجيل الخروج يا ${currentUser}؟`,
          icon: 'question',
          showCancelButton: true,
          confirmButtonText: 'تسجيل خروج',
          cancelButtonText: 'إلغاء',
          confirmButtonColor: '#d33',
          cancelButtonColor: '#2D6A4F'
        }).then(result => {
          if (result.isConfirmed) logout();
        });
      } else {
        document.getElementById('loginModal').style.display = 'flex';
      }
    });
  }

  // إغلاق المودال
  document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('loginModal').style.display = 'none';
      document.getElementById('registerModal').style.display = 'none';
    });
  });

  // التبديل بين مودال تسجيل الدخول والتسجيل
  const showRegister = document.getElementById('showRegister');
  const showLogin = document.getElementById('showLogin');
  if (showRegister) {
    showRegister.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('loginModal').style.display = 'none';
      document.getElementById('registerModal').style.display = 'flex';
    });
  }
  if (showLogin) {
    showLogin.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('registerModal').style.display = 'none';
      document.getElementById('loginModal').style.display = 'flex';
    });
  }

  // معالجة نموذج تسجيل الدخول
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('loginName').value.trim();
      if (name === '') {
        Swal.fire('خطأ', 'الرجاء إدخال اسم المستخدم', 'error');
        return;
      }
      login(name);
    });
  }

  // معالجة نموذج التسجيل
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const pass = document.getElementById('regPassword').value;
      const confirm = document.getElementById('regConfirm').value;
      if (!name || !email) {
        Swal.fire('خطأ', 'الرجاء ملء جميع الحقول', 'error');
        return;
      }
      if (pass !== confirm) {
        Swal.fire('خطأ', 'كلمة المرور غير متطابقة', 'error');
        return;
      }
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.find(u => u.email === email)) {
        Swal.fire('خطأ', 'البريد الإلكتروني مسجل مسبقاً', 'error');
        return;
      }
      users.push({ name, email, password: pass });
      localStorage.setItem('users', JSON.stringify(users));
      Swal.fire('تم الإنشاء', 'يمكنك الآن تسجيل الدخول', 'success');
      document.getElementById('registerModal').style.display = 'none';
      registerForm.reset();
      document.getElementById('loginModal').style.display = 'flex';
    });
  }

  // إغلاق المودال عند النقر خارجها
  window.addEventListener('click', (e) => {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    if (e.target === loginModal) loginModal.style.display = 'none';
    if (e.target === registerModal) registerModal.style.display = 'none';
  });

  updateUserUI();
  updateCartCount();
});

// ==================== عداد تنازلي ====================
function startCountdown(targetDate) {
  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;
    if (distance < 0) {
      const timerDiv = document.getElementById('countdownTimer');
      if (timerDiv) timerDiv.innerHTML = '<div class="time-box">انتهى العرض!</div>';
      return;
    }
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    const daysSpan = document.getElementById('days');
    const hoursSpan = document.getElementById('hours');
    const minutesSpan = document.getElementById('minutes');
    const secondsSpan = document.getElementById('seconds');
    if (daysSpan) daysSpan.innerText = String(days).padStart(2, '0');
    if (hoursSpan) hoursSpan.innerText = String(hours).padStart(2, '0');
    if (minutesSpan) minutesSpan.innerText = String(minutes).padStart(2, '0');
    if (secondsSpan) secondsSpan.innerText = String(seconds).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 7);
startCountdown(targetDate);

// ==================== الوضع الليلي ====================
const darkModeToggle = document.getElementById('darkModeToggle');
if (darkModeToggle) {
  if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }
  darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
      localStorage.setItem('darkMode', 'enabled');
      darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
      localStorage.setItem('darkMode', 'disabled');
      darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
  });
}

// ==================== أنيميشن التمرير ====================
const animateElements = document.querySelectorAll('.animate-on-scroll');
if (animateElements.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  animateElements.forEach(el => observer.observe(el));
}

// ==================== شريط البحث ====================
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
if (searchInput && searchResults) {
  const searchItems = [
    { name: 'العادات الذرية', type: 'كتاب', url: 'books.html' },
    { name: 'قوة الآن', type: 'كتاب', url: 'books.html' },
    { name: 'فكر تصبح غنياً', type: 'كتاب', url: 'books.html' },
    { name: 'الذكاء العاطفي', type: 'كتاب', url: 'books.html' },
    { name: 'قوة العادة', type: 'كتاب', url: 'books.html' },
    { name: 'الرجال من المريخ والنساء من الزهرة', type: 'كتاب', url: 'books.html' },
    { name: 'كيف تصبح أفضل نسخة من نفسك', type: 'كورس', url: 'courses.html' },
    { name: 'إدارة الأولويات بذكاء', type: 'كورس', url: 'courses.html' },
    { name: 'فهم الذات وإدارة المشاعر', type: 'كورس', url: 'courses.html' },
    { name: 'بناء العادات الناجحة', type: 'كورس', url: 'courses.html' }
  ];
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    if (query === '') {
      searchResults.classList.remove('active');
      searchResults.innerHTML = '';
      return;
    }
    const filtered = searchItems.filter(item => item.name.toLowerCase().includes(query));
    if (filtered.length > 0) {
      searchResults.innerHTML = filtered.map(item => `
        <div class="search-result-item" onclick="window.location.href='${item.url}'">
          🔍 ${item.name} <span style="color: var(--gray); font-size:0.8rem;">(${item.type})</span>
        </div>
      `).join('');
      searchResults.classList.add('active');
    } else {
      searchResults.innerHTML = '<div class="search-result-item">لا توجد نتائج</div>';
      searchResults.classList.add('active');
    }
  });
  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      searchResults.classList.remove('active');
    }
  });
}

// ==================== القائمة المتنقلة (الهامبرغر) ====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
}
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu) navMenu.classList.remove('active');
    if (hamburger) hamburger.classList.remove('active');
  });
});

// ==================== تهيئة السلة عند تحميل أي صفحة ====================
if (typeof updateCartCount === 'function') {
  updateCartCount();
}