/* ============================================
   АДАПТИВНЫЙ ВЕБОРОГО САЙТА - JavaScript
   ============================================ */

// ============================================
// 1. ОБЪЕКТ ПРИЛОЖЕНИЯ
// ============================================

const app = {
    // Данные услуг
    services: [
        {
            id: 1,
            title: 'Веб-дизайн',
            description: 'Создание красивых и функциональных дизайнов для вашего сайта.',
            icon: '🎨',
            category: 'design'
        },
        {
            id: 2,
            title: 'Разработка сайтов',
            description: 'Профессиональная разработка современных веб-приложений.',
            icon: '💻',
            category: 'web'
        },
        {
            id: 3,
            title: 'Мобильные приложения',
            description: 'Создание приложений для iOS и Android.',
            icon: '📱',
            category: 'mobile'
        },
        {
            id: 4,
            title: 'UI/UX Дизайн',
            description: 'Проектирование удобного пользовательского интерфейса.',
            icon: '✨',
            category: 'design'
        },
        {
            id: 5,
            title: 'Фронтенд разработка',
            description: 'Разработка клиентской части приложений.',
            icon: '⚙️',
            category: 'web'
        },
        {
            id: 6,
            title: 'Бэкенд разработка',
            description: 'Создание серверной части приложений.',
            icon: '🔧',
            category: 'web'
        },
        {
            id: 7,
            title: 'Кроссплатформенная разработка',
            description: 'Приложения, работающие на всех платформах.',
            icon: '🌐',
            category: 'mobile'
        },
        {
            id: 8,
            title: 'Консультирование',
            description: 'Технические консультации по развитию вашего проекта.',
            icon: '💡',
            category: 'web'
        }
    ],

    // Текущий фильтр
    currentFilter: 'all',

    // Текущий поиск
    currentSearch: '',

    // Инициализация приложения
    init() {
        this.cacheElements();
        this.bindEvents();
        this.loadTheme();
        this.renderCards();
    },

    // Кэширование элементов DOM
    cacheElements() {
        this.servicesContainer = document.getElementById('servicesContainer');
        this.searchInput = document.getElementById('searchInput');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.burgerBtn = document.getElementById('burgerBtn');
        this.nav = document.getElementById('nav');
        this.modal = document.getElementById('modal');
        this.modalClose = document.getElementById('modalClose');
        this.modalBtn = document.getElementById('modalBtn');
        this.contactForm = document.getElementById('contactForm');
        this.themeToggle = document.getElementById('themeToggle');
        this.notification = document.getElementById('notification');
        this.notificationText = document.getElementById('notificationText');
        this.noResults = document.getElementById('noResults');
        this.navLinks = document.querySelectorAll('[data-scroll]');
    },

    // Привязка событий
    bindEvents() {
        // Бургер меню
        this.burgerBtn.addEventListener('click', () => this.toggleMenu());

        // Закрытие меню по клику на ссылку
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });

        // Поиск
        this.searchInput.addEventListener('input', (e) => {
            this.currentSearch = e.target.value.toLowerCase();
            this.filterCards();
        });

        // Фильтры
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setActiveFilter(e.target);
            });
        });

        // Модальное окно
        this.modalClose.addEventListener('click', () => this.closeModal());
        this.modalBtn.addEventListener('click', () => this.closeModal());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModal();
        });

        // Форма
        this.contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));

        // Переключение темы
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // CTA кнопка на герое
        document.getElementById('ctaBtn').addEventListener('click', () => {
            this.openModal(
                'Узнайте больше',
                'Свяжитесь с нами через форму ниже, и мы расскажем вам больше о наших услугах и преимуществах!'
            );
        });
    },

    // ============================================
    // БУРГЕР МЕНЮ
    // ============================================

    toggleMenu() {
        this.burgerBtn.classList.toggle('active');
        this.nav.classList.toggle('active');
    },

    closeMenu() {
        this.burgerBtn.classList.remove('active');
        this.nav.classList.remove('active');
    },

    // ============================================
    // КАРТОЧКИ УСЛУГ
    // ============================================

    renderCards() {
        this.filterCards();
    },

    filterCards() {
        const filtered = this.services.filter(service => {
            const matchesFilter = this.currentFilter === 'all' || service.category === this.currentFilter;
            const matchesSearch = service.title.toLowerCase().includes(this.currentSearch) ||
                                service.description.toLowerCase().includes(this.currentSearch);
            return matchesFilter && matchesSearch;
        });

        this.displayCards(filtered);
        this.noResults.style.display = filtered.length === 0 ? 'block' : 'none';
    },

    displayCards(cards) {
        if (cards.length === 0) {
            this.servicesContainer.innerHTML = '';
            return;
        }

        this.servicesContainer.innerHTML = cards.map(service => `
            <div class="card" data-category="${service.category}">
                <div class="card__icon">${service.icon}</div>
                <div class="card__content">
                    <h3 class="card__title">${this.escapeHtml(service.title)}</h3>
                    <p class="card__description">${this.escapeHtml(service.description)}</p>
                    <span class="card__category">${this.escapeHtml(service.category)}</span>
                </div>
            </div>
        `).join('');

        // Добавляем обработчики для клика по карточке
        document.querySelectorAll('.card').forEach(card => {
            card.addEventListener('click', () => {
                const title = card.querySelector('.card__title').textContent;
                const desc = card.querySelector('.card__description').textContent;
                this.openModal(title, desc);
            });
        });
    },

    setActiveFilter(btn) {
        this.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = btn.dataset.filter;
        this.filterCards();
    },

    // ============================================
    // МОДАЛЬНОЕ ОКНО
    // ============================================

    openModal(title, content) {
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalBody').textContent = content;
        this.modal.classList.add('active');
    },

    closeModal() {
        this.modal.classList.remove('active');
    },

    // ============================================
    // ФОРМА ОБРАТНОЙ СВЯЗИ
    // ============================================

    handleFormSubmit(e) {
        e.preventDefault();

        // Очищаем предыдущие ошибки
        this.contactForm.querySelectorAll('.form__group').forEach(group => {
            group.classList.remove('error');
        });

        // Получаем значения формы
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            message: document.getElementById('message').value.trim()
        };

        // Валидируем
        if (!this.validateForm(formData)) {
            return;
        }

        // Сохраняем в LocalStorage (для демонстрации)
        this.saveFormDataToStorage(formData);

        // Показываем успешное уведомление
        this.showNotification('Ваше сообщение успешно отправлено!', 'success');

        // Очищаем форму
        this.contactForm.reset();
    },

    validateForm(data) {
        let isValid = true;

        // Валидация имени
        if (!data.name || data.name.length < 2) {
            this.showFieldError('name', 'Введите корректное имя (минимум 2 символа)');
            isValid = false;
        }

        // Валидация email
        if (!this.isValidEmail(data.email)) {
            this.showFieldError('email', 'Введите корректный email');
            isValid = false;
        }

        // Валидация телефона (если заполнено)
        if (data.phone && !this.isValidPhone(data.phone)) {
            this.showFieldError('phone', 'Введите корректный номер телефона');
            isValid = false;
        }

        // Валидация сообщения
        if (!data.message || data.message.length < 5) {
            this.showFieldError('message', 'Сообщение должно быть не менее 5 символов');
            isValid = false;
        }

        return isValid;
    },

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    isValidPhone(phone) {
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        return phoneRegex.test(phone);
    },

    showFieldError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const group = field.closest('.form__group');
        const errorElement = group.querySelector('.error-message');
        
        group.classList.add('error');
        errorElement.textContent = message;
    },

    saveFormDataToStorage(data) {
        // Получаем все сообщения из localStorage
        let messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        
        // Добавляем новое сообщение с временной меткой
        messages.push({
            ...data,
            timestamp: new Date().toISOString()
        });
        
        // Сохраняем обратно (максимум последние 50 сообщений)
        if (messages.length > 50) {
            messages = messages.slice(-50);
        }
        
        localStorage.setItem('contactMessages', JSON.stringify(messages));
    },

    // ============================================
    // ТЕМА ОФОРМЛЕНИЯ
    // ============================================

    toggleTheme() {
        const isDarkTheme = document.body.classList.contains('dark-theme');
        
        if (isDarkTheme) {
            document.body.classList.remove('dark-theme');
            this.themeToggle.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        } else {
            document.body.classList.add('dark-theme');
            this.themeToggle.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        }
    },

    loadTheme() {
        const savedTheme = localStorage.getItem('theme');
        
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            this.themeToggle.textContent = '☀️';
        } else {
            document.body.classList.remove('dark-theme');
            this.themeToggle.textContent = '🌙';
        }
    },

    // ============================================
    // УВЕДОМЛЕНИЯ
    // ============================================

    showNotification(message, type = 'success') {
        this.notificationText.textContent = message;
        this.notification.className = `notification show ${type === 'error' ? 'error' : ''}`;
        
        // Скрываем уведомление через 4 секунды
        setTimeout(() => {
            this.notification.classList.remove('show');
        }, 4000);
    },

    // ============================================
    // УТИЛИТЫ
    // ============================================

    // Санитизация HTML для безопасности
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

// ============================================
// 2. ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    app.init();
    console.log('✅ Приложение инициализировано');
});

// ============================================
// 3. ПЛАВНАЯ ПРОКРУТКА ПО ЯКОРЯМ
// ============================================

document.querySelectorAll('[data-scroll]').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Если это якорь на этой странице
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Закрываем мобильное меню
                if (app.nav.classList.contains('active')) {
                    app.closeMenu();
                }
            }
        }
    });
});

// ============================================
// 4. ДОПОЛНИТЕЛЬНЫЕ УТИЛИТЫ
// ============================================

// Анимация при появлении элементов в видимосту
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Применяем на загрузке
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.card, .benefit__card, .portfolio__item').forEach(el => {
        observer.observe(el);
    });
});

// ============================================
// 5. ПРОВЕРКА НА ОШИБКИ
// ============================================

// Проверяем наличие необходимых элементов
window.addEventListener('error', (event) => {
    console.error('❌ Ошибка:', event.error);
});

// Логирование основных действий
console.log('🚀 Скрипт загружен успешно');
console.log('📱 Адаптивный сайт: ' + (window.innerWidth <= 768 ? 'Мобильная версия' : window.innerWidth <= 1024 ? 'Планшет' : 'Десктоп'));
