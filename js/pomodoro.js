export default class Pomodoro {
    constructor(workSession, shortBreak, longBreak) {
        this.workSessionSec = workSession * 60;
        this.shortBreakSec = shortBreak * 60;
        this.longBreakSec = longBreak * 60;
    }
}