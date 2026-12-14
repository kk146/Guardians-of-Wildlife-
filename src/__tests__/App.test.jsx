import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createAppStore } from '../redux/store';
import App from '../App';

function renderApp(initialRoute = '/') {
  const store = createAppStore();
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialRoute]}>
        <App />
      </MemoryRouter>
    </Provider>
  );
}

describe('App Navigation and Governance Modal', () => {
  beforeEach(() => {
    window.localStorage.clear();
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      })
    );
  });

  it('renders the Save Wildlife Dashboard with primary navigation links', () => {
    renderApp('/');
    expect(screen.getAllByText(/Guardians of Wildlife/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /^Wildlife$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Programs$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Join Team$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Blog$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Contact Us$/i })).toBeInTheDocument();
  });

  it('opens and closes the Privacy Policy & Terms modal from the footer', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await user.click(screen.getByRole('button', { name: /Privacy Policy/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Citizen Data & Identity Protection/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /I Understand/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
