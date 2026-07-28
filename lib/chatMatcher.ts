import { knowledgeBase, DEFAULT_FALLBACK } from "./knowledgeBase";

/**
 * Fully offline matcher — scores each knowledge base entry by how many of
 * its keywords appear in the visitor's message, and returns the best match.
 * If nothing scores above zero, returns the default fallback message.
 *
 * No network call, no API key, no cost. Swap this for a real API-backed
 * chatbot later by replacing the call site in Chatbot.tsx if you want
 * more natural, open-ended answers — this approach trades that flexibility
 * for being completely free and instant.
 */
export function matchAnswer(rawInput: string): string {
  const input = rawInput.toLowerCase();

  let bestScore = 0;
  let bestAnswer: string | null = null;

  for (const entry of knowledgeBase) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (input.includes(keyword.toLowerCase())) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestAnswer = entry.answer;
    }
  }

  return bestAnswer ?? DEFAULT_FALLBACK;
}
