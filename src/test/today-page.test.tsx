import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import App from '../App';

describe('Today page', () => {
  afterEach(() => {
    window.location.hash = '#/';
  });

  it('renders a lead-heavy daily digest with utility rail cards', () => {
    window.location.hash = '#/';

    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Morning Signal/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /AI chipmakers race/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Today's highlights")).toBeInTheDocument();
    expect(screen.getByText('Ask Signal')).toBeInTheDocument();
  });
});
