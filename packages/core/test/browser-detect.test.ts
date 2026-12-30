import { expect, it, vi } from "vitest";
import { browserIsFirefox, browserIsOSX, browserIsSafari } from "../src/common/browser-detect.js";
import { keybindingDefaults, realizeKeybinds } from "../src/data-editor/data-editor-keybindings.js";

it("resolves keyboard defaults and browser flags during server rendering", () => {
    vi.stubGlobal("window", undefined);
    try {
        expect(realizeKeybinds(keybindingDefaults).delete).toBe("Delete");
        expect(browserIsOSX.value).toBe(false);
        expect(browserIsSafari.value).toBe(false);
        expect(browserIsFirefox.value).toBe(false);
    } finally {
        vi.unstubAllGlobals();
    }
});
