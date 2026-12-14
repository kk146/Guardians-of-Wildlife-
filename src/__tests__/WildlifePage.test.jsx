import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createAppStore } from '../redux/store';
import WildlifePage from '../pages/WildlifePage';

const MOCK_WILDLIFE = [
  {
    id: 'w-01',
    name: 'Bengal Tiger',
    scientificName: 'Panthera tigris tigris',
    category: 'Endangered Species',
    status: 'Endangered',
    origin: 'Native (India)',
    isImported: false,
    isExtinct: false,
    population: 3682,
    populationTrend: 'Increasing',
    habitat: 'Deciduous forests',
    region: 'Madhya Pradesh',
    threats: ['Poaching'],
    protectionAct: 'WPA 1972',
    image: 'https://example.com/tiger.jpg',
    summary: 'Apex predator of Indian forests.',
  },
  {
    id: 'w-05',
    name: 'Snow Leopard',
    scientificName: 'Panthera uncia',
    category: 'Vulnerable',
    status: 'Vulnerable',
    origin: 'Native (Himalayas)',
    isImported: false,
    isExtinct: false,
    population: 718,
    populationTrend: 'Stable',
    habitat: 'Alpine mountains',
    region: 'Ladakh',
    threats: ['Climate change'],
    protectionAct: 'WPA 1972',
    image: 'https://example.com/leopard.jpg',
    summary: 'Ghost of the Himalayas.',
  },
];

describe('WildlifePage', () => {
  beforeEach(() => {
    window.localStorage.clear();
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(MOCK_WILDLIFE),
      })
    );
  });

  it('fetches wildlife via Redux Thunk and supports category filtering and search', async () => {
    const user = userEvent.setup();
    const store = createAppStore();

    render(
      <Provider store={store}>
        <MemoryRouter>
          <WildlifePage />
        </MemoryRouter>
      </Provider>
    );

    expect(await screen.findByText('Bengal Tiger')).toBeInTheDocument();
    expect(screen.getByText('Snow Leopard')).toBeInTheDocument();

    // Filter by Vulnerable category
    await user.click(screen.getByRole('tab', { name: 'Vulnerable' }));
    expect(screen.queryByText('Bengal Tiger')).not.toBeInTheDocument();
    expect(screen.getByText('Snow Leopard')).toBeInTheDocument();

    // Reset to All and search by name
    await user.click(screen.getByRole('tab', { name: 'All' }));
    await user.type(screen.getByLabelText(/Search wildlife species/i), 'Tiger');
    expect(screen.getByText('Bengal Tiger')).toBeInTheDocument();
    expect(screen.queryByText('Snow Leopard')).not.toBeInTheDocument();
  });

  it('persists favorite species to localStorage when toggled', async () => {
    const user = userEvent.setup();
    const store = createAppStore();

    render(
      <Provider store={store}>
        <MemoryRouter>
          <WildlifePage />
        </MemoryRouter>
      </Provider>
    );

    const favButton = await screen.findByRole('button', {
      name: /Save Bengal Tiger to favorites/i,
    });
    await user.click(favButton);

    await waitFor(() => {
      const stored = JSON.parse(window.localStorage.getItem('gow_favoriteSpecies'));
      expect(stored).toContain('w-01');
    });
  });
});
