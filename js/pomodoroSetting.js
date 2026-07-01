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

const CookieUtil = {
    set(name, value, options = {}) {
        let cookieString = encodeURIComponent(name) + "=" + encodeURIComponent(value);

        if (options.expires) {
            if (typeof options.expires === "number") {
                const d = new Date();
                d.setTime(d.getTime() + options.expires * 24 * 60 * 60 * 1000);
                options.expires = d;
            }
            cookieString += "; expires=" + options.expires.toUTCString();
        }

        if (options.path) {
            cookieString += "; path=" + options.path;
        } else {
            cookieString += "; path=/";
        }

        if (options.domain) {
            cookieString += "; domain=" + options.domain;
        }
        if (options.httpOnly) {
            cookieString += "; HttpOnly";
        }
        if (options.secure) {
            cookieString += "; secure";
        }
        if (options.sameSite) {
            cookieString += "; samesite=" + options.sameSite;
        }

        document.cookie = cookieString;
    },

    get(name) {
        const nameEQ = encodeURIComponent(name) + "=";
        const cookies = document.cookie.split(";");

        for (let cookie of cookies) {
            let trimmedCookie = cookie.trim();

            if (trimmedCookie.indexOf(nameEQ) === 0) {
                return decodeURIComponent(trimmedCookie.substring(nameEQ.length));
            }
        }
        return null;
    },


    delete(name, path = "/", domain) {
        this.set(name, "", { expires: new Date(0), path, domain });
    }
};

