import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createAppStore } from '../redux/store';
import ContactUsPage from '../pages/ContactUsPage';

describe('ContactUsPage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('toggles FAQ accordion items on click', async () => {
    const user = userEvent.setup();
    const store = createAppStore();

    render(
      <Provider store={store}>
        <MemoryRouter>
          <ContactUsPage />
        </MemoryRouter>
      </Provider>
    );

    const secondQuestion = screen.getByRole('button', {
      name: /Why is an India Identity Card \(Aadhaar\) required/i,
    });
    expect(secondQuestion).toHaveAttribute('aria-expanded', 'false');

    await user.click(secondQuestion);
    expect(secondQuestion).toHaveAttribute('aria-expanded', 'true');
  });

  it('validates and submits a contact query with a generated ticket ID', async () => {
    const user = userEvent.setup();
    const store = createAppStore();

    render(
      <Provider store={store}>
        <MemoryRouter>
          <ContactUsPage />
        </MemoryRouter>
      </Provider>
    );

    await user.type(screen.getByLabelText(/Your Name/i), 'Kavya Rao');
    await user.type(screen.getByLabelText(/Email Address/i), 'kavya@example.com');
    await user.type(screen.getByLabelText(/Subject/i), 'Injured Owl Spotted Near Park');
    await user.type(
      screen.getByLabelText(/Message \/ Incident Details/i),
      'Found an injured barn owl near the eastern boundary wall needing rescue.'
    );

    await user.click(screen.getByRole('button', { name: /Send Message to Desk/i }));

    expect(await screen.findByText(/Query Submitted Successfully!/i)).toBeInTheDocument();
    expect(screen.getByText(/Reference Ticket ID:/i)).toBeInTheDocument();
  });
});
