import "vitest-canvas-mock";
import { vi } from "vitest";

// this is needed to make the canvas mock work for some reason
global.jest = vi;

global.ResizeObserver = vi.fn().mockImplementation(function () {
    // vitest 4 mocks called with `new` need a function (not arrow) implementation
    return {
        observe: jest.fn(),
        unobserve: jest.fn(),
        disconnect: jest.fn(),
    };
});

Image.prototype.decode = () => new Promise(resolve => window.setTimeout(resolve, 10));
