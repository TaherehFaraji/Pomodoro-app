import Pomodoro from "./pomodoro.js";
import { sessionCount, badgeWork, badgeShort, badgeLong } from './pomodoroUI.js';
import { setLanguage } from "./pomodoroLang.js";

export default class PomodoroState extends Pomodoro {
    constructor(workSession, shortBreak, longBreak) {
        super(workSession, shortBreak, longBreak);

        this.sessionCount = 0;
        this.session = 'work';
        sessionCount.innerText = `work session count : ${this.sessionCount}`; // TODO: change to 2 span
        this.setActiveMode('work');
    }

    getCurrentSession() {
        switch (this.session) {
            case 'work':
                return this.workSessionSec;
            case 'shortBreak':
                return this.shortBreakSec;
            case 'longBreak':
                return this.longBreakSec;
            default:
                return this.workSessionSec;
        }
    }

    goToNextSession() {
        this.playSound();

        if (this.session === 'work') {
            this.sessionCount++;
            sessionCount.innerText = `work session count : ${this.sessionCount}`;
            if (this.sessionCount % 4 === 0) {
                this.session = 'longBreak';
                this.setActiveMode('long');
            } else {
                this.session = 'shortBreak';
                this.setActiveMode('short');
            }
        } else {
            this.session = 'work';
            this.setActiveMode('work');
        }
        return this.getCurrentSession();
    }

    playSound() {
        const audio = document.getElementById("beepSound");
        audio.currentTime = 0;
        audio.play();
    }

    setActiveMode(mode) {

        badgeWork.style.display = 'none';
        badgeShort.style.display = 'none';
        badgeLong.style.display = 'none';

        document.querySelectorAll('.icon-item').forEach(icon => {
            icon.classList.remove('pulse');
        });
        
        if (mode === 'work') {
            badgeWork.style.display = 'block';
            document.getElementById('icon-work').classList.add('pulse');
        } else if (mode === 'short') {
            badgeShort.style.display = 'block';
            document.getElementById('icon-short').classList.add('pulse');
        } else if (mode === 'long') {
            badgeLong.style.display = 'block';
            document.getElementById('icon-long').classList.add('pulse');
        }
    }
}