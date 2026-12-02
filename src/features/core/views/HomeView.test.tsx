import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import HomeView from './HomeView';

vi.mock('@/queries/territory', () => ({
  useQuartierZones: () => ({ data: {}, isLoading: false }),
}));
vi.mock('@/queries/alaUne', () => ({
  useAlaUneData: () => ({ data: {
    article: { id: 5, type: 'article', title: 'Festival Graffiti', content: '<p>Le vrai festival.</p><script>bad()</script>' },
    event: { id: 4, type: 'event', title: 'Marathon', event_date: '2027-01-15T10:00:00Z', location: 'Barachois', content: 'Le vrai marathon.' },
    flashInfos: [],
  } }),
  useInvalidateAlaUne: () => vi.fn(),
}));
vi.mock('@/stores/authStore', () => ({
  useAuthStore: (selector: (state: { session: null; profile: null }) => unknown) =>
    selector({ session: null, profile: null }),
}));
vi.mock('@/components/ui/Toast', () => ({ useToast: () => ({}) }));
vi.mock('@/components/ui/Modal', () => ({
  default: ({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) => (
    <div role="dialog" aria-label={title}>{children}<button onClick={onClose}>Fermer</button></div>
  ),
}));
vi.mock('@/features/admin/components/AlaUne', () => ({
  default: ({ data, onViewArticle, onViewEvent }: {
    data: { article: object; event: object };
    onViewArticle: (item: object) => void;
    onViewEvent: (item: object) => void;
  }) => <>
    <button onClick={() => onViewArticle(data.article)}>Lire la suite</button>
    <button onClick={() => onViewEvent(data.event)}>Voir les détails</button>
  </>,
}));

afterEach(cleanup);

describe('HomeView highlighted content', () => {
  it('opens the actual À la une article without looking up an unrelated news ID', () => {
    render(<MemoryRouter><HomeView /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Lire la suite' }));
    const dialog = screen.getByRole('dialog', { name: 'Festival Graffiti' });
    expect(dialog.textContent).toContain('Le vrai festival.');
    expect(dialog.querySelector('script')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Fermer' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('keeps the highlighted event date, location and content together', () => {
    render(<MemoryRouter><HomeView /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Voir les détails' }));
    const dialog = screen.getByRole('dialog', { name: 'Marathon' });
    expect(dialog.textContent).toContain('Barachois');
    expect(dialog.textContent).toContain('2027');
    expect(dialog.textContent).toContain('Le vrai marathon.');
  });
});
