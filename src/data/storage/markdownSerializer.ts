import type { SavedArticle } from '../../types/saved';

export function toSavedArticleMarkdown(article: SavedArticle) {
  return `# ${article.title}

- Source: ${article.sourceName}
- Published: ${article.publishedAt}
- Saved: ${article.savedAt}
- Interest: ${article.interestId}

## Summary

${article.summary}

## Extracted Text

${article.extractedText}

## Entities

${article.entities.map((entity) => `- ${entity}`).join('\n')}
`;
}
