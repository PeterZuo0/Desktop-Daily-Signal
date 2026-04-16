import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import App from '../App';

describe('App shell', () => {
  afterEach(() => {
    window.location.hash = '#/';
  });

  it('navigates between Today, Saved, Graph, and Settings', () => {
    window.location.hash = '#/';

    render(<App />);

    expect(screen.getByText(/Daily notification 08:30/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Morning Signal/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Saved' }));
    expect(
      screen.getByRole('heading', { name: /Saved Articles/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Graph' }));
    expect(
      screen.getByRole('heading', { name: /Knowledge Graph/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Settings' }));
    expect(screen.getByRole('heading', { name: /Settings/i })).toBeInTheDocument();
  });
});
