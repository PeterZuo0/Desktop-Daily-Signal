import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from '../App';

describe('Saved page', () => {
  it('renders the three-column saved workspace', () => {
    window.location.hash = '#/saved';

    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Saved Articles/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Article Summary/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Related Entities/i }),
    ).toBeInTheDocument();
  });
});
