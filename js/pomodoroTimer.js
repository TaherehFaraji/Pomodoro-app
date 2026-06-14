import { timer } from './pomodoroUI.js';

export default class PomodoroTimer {
    /**
     * @param {PomodoroState} state - the state object that manages sessions
     */
    constructor(state) {
        this.state = state;
        this.remainingTime = state.getCurrentSession();
        this.timer = null;
        this.isRunning = false;
    }

    start() {
        if (this.isRunning) return; //اگر تایمر در حال اجراست یا زمان تموم شده، اجرا نشه 
        this.isRunning = true;

        this.timer = setInterval(() => {
            if (this.remainingTime > 0) {
                this.remainingTime--;
                this.displayTime();

            } else {
                this.pause();
                const newDuration = this.state.goToNextSession();
                this.remainingTime = newDuration;
                this.displayTime();
                this.start();
            }
        }, 1000);
    }

    pause() {
        clearInterval(this.timer);
        this.isRunning = false;
        this.timer = null;
        this.displayTime();
    }

    resume() {
        if (this.isRunning || this.remainingTime <= 0) return; // برای این متد باید تایمر متوقف یا تایم باقی مونده باشه
        this.isRunning = true;

        this.timer = setInterval(() => {
            if (this.remainingTime > 0) {
                this.remainingTime--;
                this.displayTime();
            } else {
                this.pause();
                const newDuration = this.state.goToNextSession();
                this.remainingTime = newDuration;
                this.displayTime();
                this.start();
            }
        }, 1000);
    }

    reset() {
        clearInterval(this.timer);
        this.timer = null;
        this.isRunning = false;
        this.remainingTime = this.state.getCurrentSession();
        this.displayTime();
    }

    skip() {
        clearInterval(this.timer);
        this.timer = null;
        this.isRunning = false;
        this.remainingTime = 0;
        const newDuration = this.state.goToNextSession();
        this.remainingTime = newDuration;
        this.displayTime();
        this.start();
    }

    displayTime() {
        const minutes = Math.floor(this.remainingTime / 60);
        const seconds = this.remainingTime % 60;
        timer.innerHTML = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }
}