/* ========================================
   ملف JavaScript - بن الفخامة
   الوظائف التفاعلية والديناميكية
   ======================================== */

// ========== 1. تصفية المنيو (Menu Filtering) ==========

/**
 * دالة تهيئة نظام تصفية المنيو
 * تضيف مستمعي الأحداث لأزرار التصفية
 */
function initMenuFilters() {
    // الحصول على جميع أزرار التصفية
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // إضافة مستمع حدث لكل زر
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // الحصول على فئة التصفية من خاصية data-filter
            const filterValue = this.getAttribute('data-filter');
            
            // إزالة الفئة النشطة من جميع الأزرار
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // إضافة الفئة النشطة للزر المضغوط
            this.classList.add('active');
            
            // تطبيق التصفية على المنتجات
            filterMenuItems(filterValue);
        });
    });
}

/**
 * دالة تصفية عناصر المنيو
 * @param {string} filterValue - قيمة التصفية (all, hot, cold, pastry)
 */
function filterMenuItems(filterValue) {
    // الحصول على جميع عناصر المنيو
    const menuItems = document.querySelectorAll('.menu-item');
    
    // حلقة على جميع العناصر
    menuItems.forEach(item => {
        // الحصول على فئة العنصر
        const itemCategory = item.getAttribute('data-category');
        
        // إذا كان التصفية "الكل" أو تطابقت الفئة، أظهر العنصر
        if (filterValue === 'all' || itemCategory === filterValue) {
            item.classList.remove('hidden');
            // إضافة حركة ظهور
            item.style.animation = 'fadeIn 0.5s ease-out';
        } else {
            // إخفاء العنصر
            item.classList.add('hidden');
        }
    });
}

// ========== 2. تحسين زر الواتساب العائم ==========

/**
 * دالة لتحسين وظيفة زر الواتساب
 * تتحقق من توفر رقم الواتساب وتعدل الرابط
 */
function initWhatsAppButton() {
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    
    if (whatsappBtn) {
        // يمكن تخصيص رقم الواتساب هنا
        const whatsappNumber = '966501234567'; // استبدل برقمك
        const message = 'السلام عليكم، أود الطلب من بن الفخامة';
        
        // تحديث رابط الواتساب
        whatsappBtn.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        
        // إضافة تأثير عند الضغط
        whatsappBtn.addEventListener('click', function(e) {
            // يمكن إضافة تحليلات هنا
            console.log('تم الضغط على زر الواتساب');
        });
    }
}

// ========== 3. تحسين الملاحة (Navigation Smooth Scroll) ==========

/**
 * دالة لتحسين التمرير السلس عند الضغط على الروابط
 */
function initSmoothScroll() {
    // الحصول على جميع الروابط الداخلية
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            // الحصول على معرف القسم المستهدف
            const targetId = this.getAttribute('href');
            
            // تجاهل الروابط الفارغة
            if (targetId === '#') return;
            
            // الحصول على العنصر المستهدف
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // حساب المسافة من الأعلى
                const targetPosition = targetElement.offsetTop - 100;
                
                // التمرير السلس
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== 4. تحسين الأداء والتحميل ==========

/**
 * دالة تحسين تحميل الصور
 * تحمل الصور بشكل كسول (Lazy Loading)
 */
function initLazyLoading() {
    // التحقق من دعم Intersection Observer
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // تحميل الصورة
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    
                    // إيقاف المراقبة
                    observer.unobserve(img);
                }
            });
        });
        
        // مراقبة جميع الصور
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// ========== 5. إضافة تأثيرات عند التمرير (Scroll Effects) ==========

/**
 * دالة لإضافة تأثيرات عند التمرير
 */
function initScrollEffects() {
    // الحصول على جميع عناصر المنيو
    const menuItems = document.querySelectorAll('.menu-item');
    
    // إنشاء مراقب للعناصر
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // إضافة فئة الظهور عند دخول العنصر منطقة الرؤية
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1 // يبدأ التأثير عندما يكون 10% من العنصر مرئياً
    });
    
    // مراقبة جميع عناصر المنيو
    menuItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.5s ease-out';
        observer.observe(item);
    });
}

// ========== 6. إضافة فئة نشطة للملاحة عند التمرير ==========

/**
 * دالة لتحديث الملاحة النشطة بناءً على موقع التمرير
 */
function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        // تحديث الروابط النشطة
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ========== 7. تحسين الأداء - تقليل استهلاك الموارد ==========

/**
 * دالة للتحكم في الأداء عند التمرير السريع
 */
function initPerformanceOptimization() {
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                // إضافة الوظائف المطلوبة هنا
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ========== 8. إضافة رسالة ترحيب في وحدة التحكم ==========

/**
 * دالة لطباعة رسالة ترحيب في وحدة التحكم
 */
function initConsoleMessage() {
    console.log('%c🎉 مرحباً بك في بن الفخامة!', 'color: #b8860b; font-size: 16px; font-weight: bold;');
    console.log('%cموقع إلكتروني احترافي لمقهى القهوة المختصة', 'color: #666; font-size: 12px;');
    console.log('%c📧 للتواصل: info@binalfakhama.com', 'color: #b8860b; font-size: 11px;');
}

// ========== 9. معالجة الأخطاء والتحقق من التوافقية ==========

/**
 * دالة للتحقق من توافقية المتصفح
 */
function checkBrowserCompatibility() {
    // التحقق من دعم CSS Grid
    if (!CSS.supports('display', 'grid')) {
        console.warn('متصفحك قد لا يدعم CSS Grid بالكامل');
    }
    
    // التحقق من دعم Flexbox
    if (!CSS.supports('display', 'flex')) {
        console.warn('متصفحك قد لا يدعم Flexbox بالكامل');
    }
}

// ========== 10. تهيئة جميع الوظائف عند تحميل الصفحة ==========

/**
 * دالة رئيسية لتهيئة جميع الوظائف
 */
function initializeWebsite() {
    // التحقق من توافقية المتصفح
    checkBrowserCompatibility();
    
    // تهيئة نظام التصفية
    initMenuFilters();
    
    // تهيئة زر الواتساب
    initWhatsAppButton();
    
    // تهيئة التمرير السلس
    initSmoothScroll();
    
    // تهيئة تحميل الصور الكسول
    initLazyLoading();
    
    // تهيئة تأثيرات التمرير
    initScrollEffects();
    
    // تهيئة الملاحة النشطة
    initActiveNavigation();
    
    // تهيئة تحسينات الأداء
    initPerformanceOptimization();
    
    // طباعة رسالة الترحيب
    initConsoleMessage();
    
    // طباعة رسالة النجاح
    console.log('%c✅ تم تحميل الموقع بنجاح!', 'color: #25d366; font-size: 14px; font-weight: bold;');
}

// ========== تشغيل الكود عند تحميل الصفحة ==========

// التحقق من حالة تحميل الصفحة
if (document.readyState === 'loading') {
    // إذا كانت الصفحة لا تزال تحمل
    document.addEventListener('DOMContentLoaded', initializeWebsite);
} else {
    // إذا كانت الصفحة محملة بالفعل
    initializeWebsite();
}

// ========== معالجة الأخطاء العامة ==========

/**
 * معالج عام للأخطاء
 */
window.addEventListener('error', function(event) {
    console.error('حدث خطأ:', event.error);
});

/**
 * معالج للأخطاء غير المعالجة في الوعود
 */
window.addEventListener('unhandledrejection', function(event) {
    console.error('وعد غير معالج:', event.reason);
});

// ========== إضافة وظائف مساعدة إضافية ==========

/**
 * دالة مساعدة لتنسيق الأسعار
 * @param {number} price - السعر
 * @returns {string} السعر منسق
 */
function formatPrice(price) {
    return new Intl.NumberFormat('ar-SA', {
        style: 'currency',
        currency: 'SAR'
    }).format(price);
}

/**
 * دالة مساعدة لتنسيق التاريخ
 * @param {Date} date - التاريخ
 * @returns {string} التاريخ منسق
 */
function formatDate(date) {
    return new Intl.DateTimeFormat('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
}

/**
 * دالة لفتح رابط في نافذة جديدة
 * @param {string} url - الرابط
 */
function openInNewWindow(url) {
    window.open(url, '_blank', 'noopener,noreferrer');
}

// ========== نهاية الملف ==========
