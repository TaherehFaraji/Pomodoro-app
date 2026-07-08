import PomodoroTimer from "./pomodoroTimer.js";
import PomodoroState from "./pomodoroState.js";
import PomodoroSetting from "./pomodoroSetting.js";
import * as UI from "./pomodoroUI.js";
import { setLanguage } from "./pomodoroLang.js";
import { CookieUtil } from "./cookies.js";

// CookieUtil.delete("lang");
// CookieUtil.delete("theme");

const state = new PomodoroState(25, 5, 15);
const timer = new PomodoroTimer(state);

timer.displayTime();

UI.startBtn.addEventListener("click", () => {
    timer.start();
});

UI.pauseBtn.addEventListener("click", () => {
    timer.pause();
});

UI.resumeBtn.addEventListener("click", () => {
    timer.resume();
});

UI.resetBtn.addEventListener("click", () => {
    timer.reset();
});

UI.skipBtn.addEventListener("click", () => {
    timer.skip();
});

UI.addBtn.addEventListener("click", () => {
    const title = UI.inputValue.value;
    if (title !== "") {
        UI.titleOfCard.innerHTML = `Your Task : ${title}`;
    }
});

UI.saveBtn.addEventListener("click", () => {
    const work = parseInt(UI.newWorkSession.value, 10);
    const short = parseInt(UI.newShortBreak.value, 10);
    const long = parseInt(UI.newLongBreak.value, 10);

    const settings = new PomodoroSetting(work, short, long);

    const newState = new PomodoroState(settings.getWorkSession(), settings.getShortBreak(), settings.getLongBreak());
    const newTimer = new PomodoroTimer(newState);

    newTimer.displayTime();

    UI.startBtn.addEventListener("click", () => {
        newTimer.start();
    });

    UI.pauseBtn.addEventListener("click", () => {
        newTimer.pause();
    });

    UI.resumeBtn.addEventListener("click", () => {
        newTimer.resume();
    });

    UI.resetBtn.addEventListener("click", () => {
        newTimer.reset();
    });

    UI.skipBtn.addEventListener("click", () => {
        newTimer.skip();
    });

    UI.addBtn.addEventListener("click", () => {
        const title = UI.inputValue.value;
        if (title !== "") {
            UI.titleOfCard.innerHTML = `Your Task : ${title}`;
        }
    });
});

UI.darkmode.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const theme = document.getElementById('darkModeBtn').checked ? 'dark' : 'light';
    CookieUtil.set('theme', theme, { expires: 365 });
});


UI.faLang.addEventListener("click", () => {
    setLanguage('fa');
    CookieUtil.set('lang', "fa", { expires: 365 });
});
UI.enLang.addEventListener("click", () => {
    setLanguage('en');
    CookieUtil.set('lang', "en", { expires: 365 });
});

const savedLang = CookieUtil.get('lang') || 'en';
document.getElementById('lang-select').value = savedLang;
const savedTheme = CookieUtil.get('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark');
}