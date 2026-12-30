import { expect, it } from 'vitest';
import { loadContent } from '@/lib/LoadContent';

it('every content file is valid, and no two projects share an address', () => {
    const { work } = loadContent();
    const slugs = Object.values(work).flatMap((section) => Object.keys(section.work));
    expect(slugs.length).toBeGreaterThan(0);
    expect(new Set(slugs).size).toBe(slugs.length);
});
