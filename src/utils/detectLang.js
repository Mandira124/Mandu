/**
 * Detects whether text is predominantly German or English.
 * Uses a curated list of high-frequency German function words.
 * Returns 'DE' or 'EN'.
 */
const DE_TOKENS = /\b(ich|du|er|sie|es|wir|ihr|nicht|und|oder|aber|das|die|der|ein|eine|ist|bin|bist|hat|haben|zu|mit|von|auf|für|dass|wenn|wie|was|wo|kann|werden|würde|habe|geht|gehen|machen|sagen|heute|morgen|gut|bitte|danke|ja|nein|hallo|tschüss|schön|sehr|auch|noch|mehr|doch|mal|immer|schon|beim|nach|über|unter|durch|dann|hier|dort|uns|euch|ihm|ihnen|diese|dieses|diesen|diesem|welche|welchen|welchem|welcher|sprechen|lernen|verstehen|wissen|denken|kommen|gehen|sehen|hören|lesen|schreiben|spielen|kaufen|essen|trinken|brauchen|möchten|müssen|sollen|dürfen|können|wollen|lassen)\b/gi

export function detectLang(text) {
  if (!text || text.trim().length < 2) return 'EN'
  const words = text.trim().split(/\s+/).filter(w => w.length > 1).length
  if (words === 0) return 'EN'
  const matches = (text.match(DE_TOKENS) || []).length
  return matches / words > 0.2 ? 'DE' : 'EN'
}
