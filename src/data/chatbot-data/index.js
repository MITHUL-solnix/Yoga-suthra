import { basics } from './basics';
import { poses } from './poses';
import { philosophy } from './philosophy';
import { articles } from '../articles';

const allKnowledge = { ...basics, ...poses, ...philosophy };

export const searchYogaKnowledge = (query) => {
    const lowQuery = query.toLowerCase();

    // 1. Search in our categorized knowledge base
    const knowledgeKey = Object.keys(allKnowledge).find(key =>
        lowQuery.includes(key) || key.includes(lowQuery)
    );

    if (knowledgeKey) {
        return allKnowledge[knowledgeKey];
    }

    // 2. Search in site articles
    const articleMatch = articles.find(art =>
        art.title.toLowerCase().includes(lowQuery) ||
        art.excerpt.toLowerCase().includes(lowQuery) ||
        art.content.toLowerCase().includes(lowQuery)
    );

    if (articleMatch) {
        return `I found some information in our article: **${articleMatch.title}**\n\n${articleMatch.excerpt}\n\n[Read full article](/articles/${articleMatch.slug})`;
    }

    return null;
};
