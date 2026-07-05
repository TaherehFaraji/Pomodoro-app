import { faFormCheck, enFormCheck } from "./pomodoroUI";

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

faFormCheck.addEventListener("change", () => {
    if (this.checked) {
        let lang = 'fa';
    }
});
enFormCheck.addEventListener("change", () => {
    if (this.checked) {
        let lang = 'en';
    }
});
const theme = document.getElementById('switchCheckDefault').checked ? 'dark' : 'light';
CookieUtil.set('lang', lang, { expires: 365 });
CookieUtil.set('theme', theme, { expires: 365 });
document.body.classList.toggle('dark', theme === 'dark');

const savedLang = CookieUtil.get('lang') || 'en';
const savedTheme = CookieUtil.get('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark');
}
