
// function setLanguage(element, langCode) {
//     const options = document.querySelectorAll('.language-option');
//     options.forEach(opt => opt.classList.remove('active'));

//     element.classList.add('active');

//     console.log("Aktiv dil:", langCode);
// }

// const translations = {
//     AZ: {
//         welcome: "MCM-ə xoş gəlmisiniz",
//         description: "Bu bizim çoxdilli veb saytımızdır.",
//         whoweare: "Biz kimik?",
//         maintxt: "Başlıq Hissə"
//     },
//     RU: {
//         welcome: "Добро пожаловать",
//         description: "Это наш многоязычный веб-сайт.",
//         whoweare: "Кто мы?",
//         maintxt: "Заглавная часть",
//     },
//     EN: {
//         welcome: "Welcome to MCM",
//         description: "This is our multilingual website.",
//         whoweare: "Who we are?",
//         maintxt: "Header Title"
//     }
// };

// function setLanguage(element, langCode) {
//     const options = document.querySelectorAll('.language-option');
//     options.forEach(opt => opt.classList.remove('active'));
//     element.classList.add('active');

//     localStorage.setItem('selectedLanguage', langCode);

//     const texts = document.querySelectorAll('[data-i18n]');
//     texts.forEach(el => {
//         const key = el.getAttribute('data-i18n');
//         el.textContent = translations[langCode][key] || key;
//     });

//     console.log("Aktiv dil:", langCode);
// }

// window.addEventListener('DOMContentLoaded', () => {
//     const savedLang = localStorage.getItem('selectedLanguage') || 'AZ';
//     const activeEl = document.querySelector(`.language-option[onclick*="'${savedLang}'"]`);
//     if (activeEl) {
//         setLanguage(activeEl, savedLang);
//     }
// });

const translations = {
    az: {
        welcome: "MCM-ə xoş gəlmisiniz",
        heroDesc: "Ağıllı texnologiyalarla sənayenizi daha təhlükəsiz və səmərəli edin.",
        seeNext: "Növbətini gör",
        whoweare: "Biz kimik?"
    },
    ru: {
        welcome: "Добро пожаловать в MCM",
        heroDesc: "Сделайте вашу промышленность безопаснее и эффективнее с помощью умных технологий.",
        seeNext: "Узнать больше",
        whoweare: "Кто мы?"
    },
    en: {
        welcome: "Welcome to MCM",
        heroDesc: "Make your industry safer and more efficient with smart technologies.",
        seeNext: "See What's Next",
        whoweare: "Who we are?"
    }
};

// Dil dəyişmə funksiyası
function setLanguage(element, lang) {
    // Aktiv dil düyməsini dəyiş
    document.querySelectorAll(".language-option").forEach(btn => btn.classList.remove("active"));
    element.classList.add("active");

    // Tərcümələri tətbiq et
    document.querySelectorAll("[data-translate]").forEach(el => {
        const key = el.getAttribute("data-translate");
        el.textContent = translations[lang][key] || key;
    });

    // Seçilmiş dili yadda saxla
    localStorage.setItem("siteLang", lang);
}

// Səhifə yüklənəndə yaddaşdan dili götür
document.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("siteLang") || "az";
    const activeBtn = document.querySelector(`.language-option[onclick*="${savedLang}"]`);
    if (activeBtn) setLanguage(activeBtn, savedLang);
});
