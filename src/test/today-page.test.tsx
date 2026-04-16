import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import App from '../App';

describe('Today page', () => {
  afterEach(() => {
    window.location.hash = '#/';
  });

  it('renders the morning digest header and editorial lead story hierarchy', () => {
    window.location.hash = '#/';

    render(<App />);

    expect(screen.getByText(/Freshness/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Morning Signal/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /AI chipmakers race/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Today's highlights")).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Saved today/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Ask Signal/i }),
    ).toBeInTheDocument();
  });
});
