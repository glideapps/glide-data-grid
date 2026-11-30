import { describe, expect, it, vi } from "vitest";
import { getDataEditorTheme, mergeAndRealizeTheme } from "../src/common/styles.js";
import { measureColumn } from "../src/data-editor/use-column-sizer.js";
import { drawHeader } from "../src/internal/data-grid/render/data-grid-render.header.js";
import type { MappedGridColumn } from "../src/internal/data-grid/render/data-grid-lib.js";
import type { SpriteManager } from "../src/internal/data-grid/data-grid-sprites.js";

const theme = mergeAndRealizeTheme(getDataEditorTheme());
const spriteManager = {} as SpriteManager;

function renderHeader(ctx: CanvasRenderingContext2D, column: MappedGridColumn, selected = false) {
    drawHeader(
        ctx,
        0,
        0,
        200,
        64,
        column,
        selected,
        theme,
        false,
        undefined,
        undefined,
        false,
        0,
        spriteManager,
        undefined,
        false
    );
}

describe("header lines", () => {
    it("keeps the standard title rendering when headerLines is absent", () => {
        const ctx = document.createElement("canvas").getContext("2d")!;
        const fillText = vi.spyOn(ctx, "fillText");
        renderHeader(ctx, { title: "Legacy", width: 200, sourceIndex: 0, sticky: false } as MappedGridColumn);
        expect(fillText).toHaveBeenCalledWith("Legacy", expect.any(Number), expect.any(Number));
    });

    it("draws each line with its own alignment, font, and color", () => {
        const ctx = document.createElement("canvas").getContext("2d")!;
        const drawn: { text: string; x: number; align: string; font: string; color: string }[] = [];
        vi.spyOn(ctx, "fillText").mockImplementation((text, x) => {
            drawn.push({ text, x, align: ctx.textAlign, font: ctx.font, color: String(ctx.fillStyle) });
        });

        renderHeader(
            ctx,
            {
                title: "Accessible title",
                width: 200,
                sourceIndex: 0,
                sticky: false,
                headerLines: [
                    { text: "Left", align: "left", fontStyle: "600 15px" },
                    { text: "Center", align: "center", color: "#64748b" },
                    { text: "Right", align: "right", fontStyle: "11px" },
                ],
            } as MappedGridColumn
        );

        expect(drawn.map(line => [line.text, line.x, line.align])).toEqual([
            ["Left", 8, "left"],
            ["Center", 100, "center"],
            ["Right", 192, "right"],
        ]);
        expect(drawn[0].font).toContain("600 15px");
        expect(drawn[1].color).toBe("#64748b");
        expect(drawn[2].font).toContain("11px");
    });

    it("includes visual header lines when measuring an automatic column", () => {
        const ctx = document.createElement("canvas").getContext("2d")!;
        const plain = measureColumn(ctx, theme, { id: "plain", title: "A" }, 0, [], 20, 500, false, () => undefined);
        const rich = measureColumn(
            ctx,
            theme,
            { id: "rich", title: "A", headerLines: [{ text: "A much longer visual heading" }] },
            0,
            [],
            20,
            500,
            false,
            () => undefined
        );
        expect(rich.width).toBeGreaterThan(plain.width);
    });

    it("uses headerLineGap as the exact space between line boxes", () => {
        const lineDistance = (gap: number) => {
            const ctx = document.createElement("canvas").getContext("2d")!;
            const positions: number[] = [];
            vi.spyOn(ctx, "fillText").mockImplementation((_text, _x, y) => {
                positions.push(y);
            });
            renderHeader(
                ctx,
                {
                    title: "A",
                    width: 200,
                    sourceIndex: 0,
                    sticky: false,
                    headerLineGap: gap,
                    headerLines: [
                        { text: "A", lineHeight: 14 },
                        { text: "B", lineHeight: 14 },
                    ],
                } as MappedGridColumn
            );
            return positions[1] - positions[0];
        };

        expect(lineDistance(10) - lineDistance(0)).toBe(10);
    });
});
