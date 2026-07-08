const title = document.getElementById("title");
const sessionCount = document.getElementById("sessionCount");
const startbtn = document.getElementById("start-btn");
const pausebtn = document.getElementById("pause-btn");
const resumebtn = document.getElementById("resume-btn");
const resetbtn = document.getElementById("reset-btn");
const skipbtn = document.getElementById("skip-btn");
const TaskInput = document.getElementById("input-value");
const TaskAddbtn = document.getElementById("add-btn");
const firstHeadersetting = document.getElementById("firstHeaderSetting");
const secondHeaderSetting = document.getElementById("secondHeaderSetting");
const inputValueWork = document.getElementById("inputValue-work");
const inputValueShortBreak = document.getElementById("inputValue-shortBreak");
const inputValueLongBreak = document.getElementById("inputValue-longBreak");
const savebtn = document.getElementById("save-btn");
const dropdown = document.getElementById("dropdown");
const faLang = document.getElementById("fa");
const enLang = document.getElementById("en");

const translations = {
    en: {
        title: "Your Task :",
        sessionCount: "work session count :",
        startbtn: "start",
        pausebtn: "pause",
        resumebtn: "resume",
        resetbtn: "reset",
        skipbtn: "skip",
        TaskInput: "Task",
        TaskAddbtn: "Add",
        firstHeadersetting: "Please enter your arbitrary values :",
        secondHeaderSetting: "Please choose your language :",
        inputValueWork: "work session",
        inputValueShortBreak: "short break",
        inputValueLongBreak: "long break",
        savebtn: "save",
        dropdown: "Languages",
        faLang: "Persion",
        enLang: "English"
    },

    fa: {
        title: "عنوان کار :",
        sessionCount: "تعداد جلسات کاری :",
        startbtn: "شروع",
        pausebtn: "توقف",
        resumebtn: "ادامه",
        resetbtn: "بازنشانی",
        skipbtn: "رد کردن",
        TaskInput: "کار شما :",
        TaskAddbtn: "افزودن",
        firstHeadersetting: "لطفا مدت زمان دلخواه خود را وارد نمایید :",
        secondHeaderSetting: "لطفا زبان خود را انتخاب کنید :",
        inputValueWork: "جلسه کاری",
        inputValueShortBreak: "استراحت کوتاه ",
        inputValueLongBreak: "استراحت طولانی",
        savebtn: "ذخیره",
        dropdown: "زبان ها",
        faLang: "فارسی",
        enLang: "انگلیسی"
    }
}

export function setLanguage(lang) {
    const t = translations[lang];

    document.documentElement.dir = (lang === 'fa') ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    title.textContent = t.title;
    sessionCount.textContent = t.sessionCount;
    startbtn.textContent = t.startbtn;
    pausebtn.textContent = t.pausebtn;
    resumebtn.textContent = t.resumebtn;
    resetbtn.textContent = t.resetbtn;
    skipbtn.textContent = t.skipbtn;
    TaskInput.placeholder = t.TaskInput;
    TaskAddbtn.textContent = t.TaskAddbtn;
    firstHeadersetting.textContent = t.firstHeadersetting;
    secondHeaderSetting.textContent = t.secondHeaderSetting;
    inputValueWork.placeholder = t.inputValueWork;
    inputValueShortBreak.placeholder = t.inputValueShortBreak;
    inputValueLongBreak.placeholder = t.inputValueLongBreak;
    savebtn.textContent = t.savebtn;
    dropdown.textContent = t.dropdown;
    faLang.textContent = t.faLang;
    enLang.textContent = t.enLang;
}