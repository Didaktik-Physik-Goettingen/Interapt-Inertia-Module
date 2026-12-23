import { afterEach, describe, expect, it, vi } from 'vitest';
import { errorUnitUrl, openErrorUnit } from './error-unit';

describe('the way to the unit „Fehlerfortpflanzung“', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it('is the local server in development and /fehler/ beside the module on the server', () => {
        expect(errorUnitUrl()).toBe('http://localhost:4206/');
        vi.stubGlobal('location', { hostname: 'interapt.uni-goettingen.de' });
        vi.spyOn(document, 'baseURI', 'get').mockReturnValue('https://interapt.uni-goettingen.de/gas/');
        expect(errorUnitUrl()).toBe('https://interapt.uni-goettingen.de/fehler/');
    });

    it('opens a new tab without access to this one', () => {
        const open = vi.spyOn(window, 'open').mockReturnValue(null);
        openErrorUnit();
        expect(open).toHaveBeenCalledWith('http://localhost:4206/', '_blank', 'noopener');
    });
});
