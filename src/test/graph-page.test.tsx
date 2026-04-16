import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from '../App';

describe('Graph page', () => {
  it('opens the graph page in interest view', () => {
    window.location.hash = '#/graph';

    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Knowledge Graph/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Technology' })).toBeInTheDocument();
    expect(screen.getByText(/Related saved articles/i)).toBeInTheDocument();
  });
});
