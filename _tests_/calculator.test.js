import { divide } from '../src/calculator.js';

describe('divide', () => {
    it('divides two positive numbers', () => {
        expect(divide(6, 2)).toBe(3);
    });

    it('divides a negative number', () => {
        expect(divide(-6, 2)).toBe(-3);
    });

    it('throws TypeError when arguments are not numbers', () => {
        expect(() => divide(2, '3')).toThrow('divide expects two numbers');
        expect(() => divide('2', 3)).toThrow('divide expects two numbers');
        expect(() => divide(null, undefined)).toThrow('divide expects two numbers');  
    });

    it('throws TypeError when arguments are NaN', () => {
        expect(() => divide(NaN, 2)).toThrow('divide expects two valid numbers');
        expect(() => divide(2, NaN)).toThrow('divide expects two valid numbers');
    });

    it('throws Error when dividing by zero', () => {
        expect(() => divide(6, 0)).toThrow('Division by zero is not allowed.');
    }); 

    it('throws TypeError when both arguments are boolean', () => {
        expect(() => divide(true, 2)).toThrow('divide expects two numbers');
    });

});


