import { render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import App from '../App';

describe('Sidebar interest tree', () => {
  afterEach(() => {
    window.location.hash = '#/';
  });

  it('renders AI as a child topic under Technology in the primary sidebar', () => {
    window.location.hash = '#/';

    render(<App />);

    const interestRegion = screen.getByRole('region', { name: /Interest tree/i });
    const technologyBranch = within(interestRegion)
      .getByText('Technology')
      .closest('li');

    expect(technologyBranch).not.toBeNull();
    expect(within(technologyBranch!).getByText('AI')).toBeInTheDocument();
    expect(within(interestRegion).getByText('Building Materials')).toBeInTheDocument();
  });
});
