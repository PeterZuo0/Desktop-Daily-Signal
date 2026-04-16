import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from '../App';

describe('Saved page', () => {
  it('renders the saved workspace with a shared page intro and three-column layout', () => {
    window.location.hash = '#/saved';

    render(<App />);

    expect(
      screen.getByText(
        /Browse saved reporting and derived knowledge without leaving the editorial workspace/i,
      ),
    ).toBeInTheDocument();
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
