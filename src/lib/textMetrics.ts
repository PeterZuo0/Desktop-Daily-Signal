import { layout, prepare } from '@chenglou/pretext';

interface EstimateHeadlineLinesInput {
  text: string;
  width: number;
  fontSize: number;
  fontFamily: string;
  maxLines: number;
}

function estimateWithFallback(input: EstimateHeadlineLinesInput) {
  const estimatedCharsPerLine = Math.max(
    1,
    Math.floor(input.width / (input.fontSize * 0.58)),
  );
  const estimatedLines = Math.ceil(input.text.length / estimatedCharsPerLine);

  return Math.min(Math.max(1, estimatedLines), input.maxLines);
}

export function estimateHeadlineLines(input: EstimateHeadlineLinesInput) {
  if (
    typeof navigator !== 'undefined' &&
    navigator.userAgent.toLowerCase().includes('jsdom')
  ) {
    return estimateWithFallback(input);
  }

  try {
    const prepared = prepare(input.text, `${input.fontSize}px ${input.fontFamily}`);
    const { lineCount } = layout(prepared, input.width, input.fontSize * 1.18);

    return Math.min(Math.max(1, lineCount), input.maxLines);
  } catch {
    return estimateWithFallback(input);
  }
}
