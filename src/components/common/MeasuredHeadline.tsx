import { createElement } from 'react';

import { estimateHeadlineLines } from '../../lib/textMetrics';

interface MeasuredHeadlineProps {
  as?: 'h1' | 'h2' | 'h3';
  className: string;
  fontFamily: string;
  fontSize: number;
  maxLines: number;
  text: string;
  width: number;
}

export function MeasuredHeadline({
  as = 'h2',
  className,
  fontFamily,
  fontSize,
  maxLines,
  text,
  width,
}: MeasuredHeadlineProps) {
  const lineClamp = estimateHeadlineLines({
    text,
    width,
    fontSize,
    fontFamily,
    maxLines,
  });

  return createElement(
    as,
    {
      className,
      style: {
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: lineClamp,
        overflow: 'hidden',
      },
    },
    text,
  );
}
