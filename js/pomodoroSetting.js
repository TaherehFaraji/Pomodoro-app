export default class PomodoroSetting {
    constructor(newWorkSession, newShortBreak, newLongBreak) {
        this.#setWorkSession(newWorkSession);
        this.#setShortSession(newShortBreak);
        this.#setLongSession(newLongBreak);
    }

    validation(time) {
        if (Number.isNaN(time)) {
            console.log(time + " is not a valid number");
            return null;
        } else if (!Number.isInteger(time)) {
            console.log(time + " must be an integer");
            return null;
        } else if (time <= 0) {
            console.log(time + " must be positive");
            return null;
        }

        return time;
    }


    #setWorkSession(newWorkSession) {
        const validTime = this.validation(newWorkSession);
        this.newWorkSession = validTime;
    }

    #setShortSession(newShortBreak) {
        const validTime = this.validation(newShortBreak);
        this.newShortBreak = validTime;
    }

    #setLongSession(newLongBreak) {
        const validTime = this.validation(newLongBreak);
        this.newLongBreak = validTime;
    }

    getWorkSession() {
        return this.newWorkSession;
    }

    getShortBreak() {
        return this.newShortBreak;
    }

    getLongBreak() {
        return this.newLongBreak;
    }
}