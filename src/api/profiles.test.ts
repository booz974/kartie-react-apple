import { beforeEach, describe, expect, it, vi } from 'vitest';

const mockFrom = vi.fn();
const mockUpdate = vi.fn();
const mockUpsert = vi.fn();
const mockEq = vi.fn();
const mockSelect = vi.fn();
const mockMaybeSingle = vi.fn();

vi.mock('@/lib/supabase', () => ({
  supabase: { from: mockFrom },
}));

const updates = {
  id: 'user-uuid',
  first_name: 'Jeanne',
  last_name: 'Payet',
  avatar_url: 'https://example.org/a.png',
};

const row = {
  username: null,
  role: 'user',
  quartier_id: 3,
  first_name: 'Jeanne',
  last_name: 'Payet',
  avatar_url: 'https://example.org/a.png',
};

describe('upsertProfile', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockFrom.mockReturnValue({ update: mockUpdate, upsert: mockUpsert });
    mockUpdate.mockReturnValue({ eq: mockEq });
    mockEq.mockReturnValue({ select: mockSelect });
    mockSelect.mockReturnValue({ maybeSingle: mockMaybeSingle });
    mockMaybeSingle.mockResolvedValue({ data: row, error: null });
  });

  it('updates the own row with editable columns only and returns it', async () => {
    const { upsertProfile } = await import('./profiles');
    const extra = { ...updates, updated_at: new Date() };

    await expect(upsertProfile(extra)).resolves.toEqual(row);

    expect(mockFrom).toHaveBeenCalledWith('profiles');
    expect(mockUpdate).toHaveBeenCalledWith({
      first_name: 'Jeanne',
      last_name: 'Payet',
      avatar_url: 'https://example.org/a.png',
    });
    expect(mockEq).toHaveBeenCalledWith('id', 'user-uuid');
    expect(mockUpsert).not.toHaveBeenCalled();
  });

  it('throws the database error', async () => {
    const error = { message: 'permission denied' };
    mockMaybeSingle.mockResolvedValue({ data: null, error });
    const { upsertProfile } = await import('./profiles');

    await expect(upsertProfile(updates)).rejects.toBe(error);
  });

  it('throws when no row matched', async () => {
    mockMaybeSingle.mockResolvedValue({ data: null, error: null });
    const { upsertProfile } = await import('./profiles');

    await expect(upsertProfile(updates)).rejects.toThrow('Aucun profil mis à jour');
  });
});
