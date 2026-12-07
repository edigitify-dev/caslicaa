/** Expand English engineering abbreviations before generating localized copy.
 * Numbers, measurement scales, brands, model codes, and filter grades stay intact.
 */
export function expandTranslationTerminology(source: string) {
  return source
    .replace(/\bR\s*&\s*D\b/gi, "research and development")
    .replace(/\bNCR\b/gi, "National Capital Region")
    .replace(/\b(air handling units?)\s*\(AHUs?\)/gi, "$1")
    .replace(/\b(relative humidity)\s*\(RH\)/gi, "$1")
    .replace(/\bAHUs\b/gi, "air handling units")
    .replace(/\bAHU\b/gi, "air handling unit")
    .replace(/\bCFM\b/gi, "cubic feet per minute")
    .replace(/\bRH\b/gi, "relative humidity")
    .replace(/\bHVAC\b/gi, "heating, ventilation and air conditioning")
    .replace(/\bVOCs?\b/gi, "volatile organic compounds")
    .replace(
      /\bHEPA\s+(filtration|filters?|filtering)\b/gi,
      "high-efficiency particulate air $1",
    )
    .replace(/\bHEPA\b/gi, "high-efficiency particulate air filter")
    .replace(/deg\s*C\b/gi, "°C");
}
