import { describe, expect, it } from 'vitest';
import { canCreateListing, expiryDate } from '@/lib/marketplace';
describe('Surehome rules',()=>{it('allows three free listings',()=>{expect(canCreateListing(2)).toBe(true);expect(canCreateListing(3)).toBe(false);});it('expires listings after 30 days',()=>{expect(expiryDate(new Date('2026-01-01T00:00:00Z'))).toBe('2026-01-31T00:00:00.000Z');});});
