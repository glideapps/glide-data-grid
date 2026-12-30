class Lazy<T> {
    private fn: () => T;
    private val: T | undefined;
    constructor(fn: () => T) {
        this.fn = fn;
    }

    public get value() {
        return this.val ?? (this.val = this.fn());
    }
}

function lazy<T>(fn: () => T) {
    return new Lazy(fn);
}

// Server rendering can read these flags before a browser window exists.
export const browserIsFirefox = lazy(
    () => typeof window !== "undefined" && window.navigator.userAgent.includes("Firefox")
);
export const browserIsSafari = lazy(
    () =>
        typeof window !== "undefined" &&
        window.navigator.userAgent.includes("Mac OS") &&
        window.navigator.userAgent.includes("Safari") &&
        !window.navigator.userAgent.includes("Chrome")
);
export const browserIsOSX = lazy(
    () => typeof window !== "undefined" && window.navigator.platform.toLowerCase().startsWith("mac")
);
