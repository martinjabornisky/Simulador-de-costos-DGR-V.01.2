/**
 * Search Engine - Fuzzy matcher for NAES activities
 */

class NaesSearchEngine {
    constructor(data) {
        this.data = data;
        // Pre-process data for faster search
        this.processedData = this.data.map(item => ({
            ...item,
            searchString: this.normalize(`${item.name} ${item.tags.join(' ')} ${item.code}`)
        }));
    }

    normalize(str) {
        return str
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "") // Remove accents
            .replace(/[^a-z0-9\s]/g, " ") // Replace non-alphanumeric with space
            .replace(/\s+/g, " ") // Collapse multiple spaces
            .trim();
    }

    search(query, maxResults = 5) {
        if (!query || query.trim().length === 0) return [];

        const normalizedQuery = this.normalize(query);
        const tokens = normalizedQuery.split(" ").filter(t => t.length > 2); // Ignore very short words like "de", "en", "el"

        // If query is very short, use it as a token anyway
        if (tokens.length === 0 && normalizedQuery.length > 0) {
            tokens.push(normalizedQuery);
        }

        const scoredResults = this.processedData.map(item => {
            let score = 0;
            const targetString = item.searchString;

            // 1. Exact phrase match gets highest bonus
            if (targetString.includes(normalizedQuery)) {
                score += 50;
            }

            // 2. Exact word match gets high bonus
            const targetTokens = targetString.split(" ");

            for (const token of tokens) {
                // Exact code match
                if (token === item.code) {
                    score += 100;
                    break;
                }

                // Exact word match
                if (targetTokens.includes(token)) {
                    score += 20;
                }
                // Partial word match
                else if (targetString.includes(token)) {
                    score += 5;
                }
            }

            // Small penalty for long descriptions to favor concise matches
            score -= (item.name.length * 0.05);

            return { ...item, score };
        });

        // Filter and sort
        return scoredResults
            .filter(item => item.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, maxResults);
    }

    // Identifies if an entry falls under wholesale or retail base logic
    categorizeSearchType(query) {
        const q = this.normalize(query);
        if (q.includes('mayor') || q.includes('mayorista')) return 'MAYORISTA';
        if (q.includes('menor') || q.includes('minorista')) return 'MINORISTA';
        return 'UNKNOWN';
    }
}
