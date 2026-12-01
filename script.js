
const translations = {
    en: {
        home: "Home",
        levels: "Levels",
        songs: "Songs",
        about: "About",
        title: "Learn English Through Music",
        subtitle: "Listen. Learn. Improve.",
        start: "Start Learning",
        choose: "Choose Your Level",
        explore: "Explore Music",
        description: "Discover songs and improve your English skills.",
        aboutTitle: "About Our Platform",
        aboutText: "Learn vocabulary, listening and pronunciation through music.",
        footer: "Learn English. Feel the Music."
    },

    ru: {
        home: "Главная",
        levels: "Уровни",
        songs: "Песни",
        about: "О платформе",
        title: "Изучай английский через музыку",
        subtitle: "Слушай. Учись. Развивайся.",
        start: "Начать обучение",
        choose: "Выбери свой уровень",
        explore: "Исследуй музыку",
        description: "Открывай песни и улучшай свой английский.",
        aboutTitle: "О нашей платформе",
        aboutText: "Изучай лексику, аудирование и произношение через музыку.",
        footer: "Изучай английский. Чувствуй музыку."
    },

    kz: {
        home: "Басты бет",
        levels: "Деңгейлер",
        songs: "Әндер",
        about: "Платформа туралы",
        title: "Ағылшын тілін музыка арқылы үйрен",
        subtitle: "Тыңда. Үйрен. Дамы.",
        start: "Оқуды бастау",
        choose: "Өз деңгейіңді таңда",
        explore: "Музыканы зертте",
        description: "Әндер арқылы ағылшын тіліңді жетілдір.",
        aboutTitle: "Біздің платформа туралы",
        aboutText: "Музыка арқылы сөздік қорды, тыңдалымды және айтылымды дамыт.",
        footer: "Ағылшын тілін үйрен. Музыканы сезін."
    }
};

function changeLanguage(language) {
    const t = translations[language];
    if (!t) return;

    document.querySelector('nav a[href="#home"]').textContent = t.home;
    document.querySelector('nav a[href="#levels"]').textContent = t.levels;
    document.querySelector('nav a[href="#songs"]').textContent = t.songs;
    document.querySelector('nav a[href="#about"]').textContent = t.about;

    document.querySelector('.hero h2').textContent = t.title;
    document.querySelector('.hero p').textContent = t.subtitle;
    document.querySelector('.button').textContent = t.start;

    document.querySelector('#levels h2').textContent = t.choose;
    document.querySelector('#songs h2').textContent = t.explore;
    document.querySelector('#songs p').textContent = t.description;
    document.querySelector('#about h2').textContent = t.aboutTitle;
    document.querySelector('#about p').textContent = t.aboutText;
    document.querySelector('footer p').textContent = t.footer;

    localStorage.setItem("selectedLanguage", language);
}

document.addEventListener("DOMContentLoaded", function() {
    const savedLanguage = localStorage.getItem("selectedLanguage") || "en";
    changeLanguage(savedLanguage);
});
