import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createAppStore } from '../redux/store';
import JoinTeamPage from '../pages/JoinTeamPage';

describe('JoinTeamPage', () => {
  beforeEach(() => {
    window.localStorage.clear();
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      })
    );
  });

  it('displays 20,000+ volunteers banner and toggles India Aadhaar field by citizenship', async () => {
    const user = userEvent.setup();
    const store = createAppStore();

    render(
      <Provider store={store}>
        <MemoryRouter>
          <JoinTeamPage onOpenLegal={vi.fn()} />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText(/20,450\+ Volunteers Joined Nationwide/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/India Identity Card \(Aadhaar Number/i)).toBeInTheDocument();

    // Switch to International volunteer
    await user.click(screen.getByLabelText(/International \/ Non-Indian Volunteer/i));
    expect(
      screen.queryByLabelText(/India Identity Card \(Aadhaar Number/i)
    ).not.toBeInTheDocument();
    expect(screen.getByLabelText(/Passport \/ National ID Number/i)).toBeInTheDocument();
  });

  it('validates fields and stores valid volunteer registration in localStorage', async () => {
    const user = userEvent.setup();
    const store = createAppStore();

    render(
      <Provider store={store}>
        <MemoryRouter>
          <JoinTeamPage onOpenLegal={vi.fn()} />
        </MemoryRouter>
      </Provider>
    );

    // Submit empty form to trigger validation
    await user.click(screen.getByRole('button', { name: /Submit Volunteer Application/i }));
    expect(screen.getByText(/Please enter your full name/i)).toBeInTheDocument();

    // Fill out valid Indian citizen volunteer data
    await user.type(screen.getByLabelText(/Full Name/i), 'Aarav Verma');
    await user.type(screen.getByLabelText(/Email Address/i), 'aarav@example.com');
    await user.type(screen.getByLabelText(/Mobile Number/i), '9876543210');
    await user.type(screen.getByLabelText(/Age/i), '25');
    await user.selectOptions(screen.getByLabelText(/State \/ UT/i), 'Karnataka');
    await user.type(screen.getByLabelText(/India Identity Card/i), '123456789012');
    await user.type(
      screen.getByLabelText(/Why do you want to join/i),
      'Passionate about protecting endangered species and restoring forests.'
    );
    await user.click(screen.getByRole('checkbox'));

    await user.click(screen.getByRole('button', { name: /Submit Volunteer Application/i }));

    expect(await screen.findByText(/Welcome aboard, Aarav Verma!/i)).toBeInTheDocument();
    const saved = JSON.parse(window.localStorage.getItem('gow_volunteers'));
    expect(saved).toHaveLength(1);
    expect(saved[0].aadhaarMasked).toBe('XXXX-XXXX-9012');
  });
});
