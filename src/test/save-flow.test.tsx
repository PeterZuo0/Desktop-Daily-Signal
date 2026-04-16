import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import App from '../App';

describe('Save flow', () => {
  afterEach(() => {
    window.location.hash = '#/';
  });

  it('shows lightweight save feedback and increments Saved today', () => {
    window.location.hash = '#/';

    render(<App />);

    fireEvent.click(screen.getAllByRole('button', { name: /Save/i })[0]);

    expect(
      screen.getByRole('heading', { name: /Morning Signal/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Saved today/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Saved to knowledge library/i)).toBeInTheDocument();
    expect(screen.getByText(/1 articles saved today/i)).toBeInTheDocument();
  });
});
