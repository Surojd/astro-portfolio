// Single source of truth for years of experience.
// The number is derived from the current year, so it updates automatically
// each January without touching any page copy.
export const DEVELOPMENT_START_YEAR = 2016;

/**
 * Whole years since the development start year.
 * @param {Date} [now]
 * @returns {number}
 */
export function yearsOfExperience(now = new Date()) {
	const years = now.getFullYear() - DEVELOPMENT_START_YEAR;
	return years > 0 ? years : 0;
}

/**
 * Short label used in marketing copy, e.g. "10+".
 * @param {Date} [now]
 * @returns {string}
 */
export function yearsLabel(now = new Date()) {
	return `${yearsOfExperience(now)}+`;
}
