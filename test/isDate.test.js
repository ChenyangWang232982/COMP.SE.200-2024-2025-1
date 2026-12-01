import { describe, expect, it } from 'vitest'
import isDate from "../src/isDate.js"

describe("isData tests, based on the test plan written by me", () => {
    it("It should return a true for data object", () => {
        const value = new Date("2026-11-23");
        expect(isDate(value)).toBe(true);
    })
    // I don't know why but it seem that I have wrote this one in the document to be false when it should be true as the isDate functions clearly does not check if the data is valid. Oh well ;D
    it("retuns false for invalid Date object", () => {
        const value = new Date("invalid");
        expect(isDate(value)).toBe(false);
    })
    it("It must retuns a false for date in string from", () => {
        expect(isDate("2026-11-23")).toBe(false);
    })
    it("retur false for a null object", () => {
        expect(isDate(null)).toBe(false);
    })
    it("Fals because input is a plain object", () => {
        expect(isDate({})).toBe(false);
    })
    it("False input an empty array", () => {
        expect(isDate([])).toBe(false);
    })
    it("False for set object", () => {
        expect(isDate(new Set())).toBe(false);
    })
    it("false for map object", () => {
        expect(isDate(new Map())).toBe(false);
    })
    it("false for lambda functions", () => {
        expect(isDate(() => { })).toBe(false);
    })
})


// Additional tests generated using LLM module.
describe('isData tests, generated a LLM module, using Microsoft Copilot Chat.', () => {
    it('returns true for current date', () => {
        expect(isDate(new Date())).toBe(true);
    });

    it('returns true for epoch date', () => {
        expect(isDate(new Date(0))).toBe(true);
    });

    it('returns true for far future date', () => {
        expect(isDate(new Date('9999-12-31'))).toBe(true);
    });

    it('returns true for leap day', () => {
        expect(isDate(new Date('2024-02-29'))).toBe(true);
    });

    it('returns false for undefined', () => {
        expect(isDate(undefined)).toBe(false);
    });

    it('returns false for an empty string', () => {
        expect(isDate('')).toBe(false);
    });

    it('returns false for a date-like string', () => {
        expect(isDate('2024-02-29T12:00:00Z')).toBe(false);
    });

    it('returns false for a timestamp number', () => {
        expect(isDate(Date.now())).toBe(false);
    });

    it('returns false for NaN', () => {
        expect(isDate(NaN)).toBe(false);
    });

    it('returns false for Infinity', () => {
        expect(isDate(Infinity)).toBe(false);
    });

    it('returns false for a boolean', () => {
        expect(isDate(true)).toBe(false);
        expect(isDate(false)).toBe(false);
    });

    it('returns false for a symbol', () => {
        expect(isDate(Symbol('date'))).toBe(false);
    });

    it('returns false for a bigint', () => {
        expect(isDate(123n)).toBe(false);
    });

    it('returns false for a boxed string', () => {
        expect(isDate(new String('2026-10-31'))).toBe(false);
    });

    it('returns false for a boxed number', () => {
        expect(isDate(new Number(0))).toBe(false);
    });

    it('returns false for a plain object with date properties', () => {
        expect(
            isDate({
                year: 2026,
                month: 10,
                day: 31,
            }),
        ).toBe(false);
    });

    it('returns false for an object mimicking Date', () => {
        expect(
            isDate({
                getTime: () => 0,
                toISOString: () => '2026-10-31T00:00:00.000Z',
            }),
        ).toBe(false);
    });

    it('returns false for Date constructor itself', () => {
        expect(isDate(Date)).toBe(false);
    });

    it('returns false for Date.now', () => {
        expect(isDate(Date.now)).toBe(false);
    });

    it('returns true for a Date subclass instance', () => {
        class MyDate extends Date { }
        expect(isDate(new MyDate())).toBe(true);
    });

    it('returns false for Object.create(Date.prototype)', () => {
        const fakeDate = Object.create(Date.prototype);
        expect(isDate(fakeDate)).toBe(false);
    });
});
