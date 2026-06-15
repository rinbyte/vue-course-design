// Shared wiki image URL resolver

const WIKI_BASE = 'https://stardewvalleywiki.com'

/**
 * Resolve a wiki image URL from a hash map
 * @param {Object} hashes - e.g. CROP_IMAGE_HASHES, FISH_IMAGE_HASHES
 * @param {string} name - English item name (spaces are auto-replaced with _)
 * @returns {string|null} Full wiki URL or null if not found
 */
export function wikiImageUrl(hashes, name) {
  const key = name.replace(/ /g, '_')
  const h = hashes[name] || hashes[key]
  return h ? WIKI_BASE + h : null
}
