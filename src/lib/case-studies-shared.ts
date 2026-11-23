export function caseStudyCardTitle(title: string): string {
  if (title.includes(":")) return title.split(":")[0].trim();
  return (
    title
      .replace(
        /\s*(?:Moisture Control Solutions|Humidity Control & Bonding Optimization|Dehumidification & Frost Elimination|Humidity & Moisture Preservation|Environmental Control & Packaging Seal Preservation|Corrosion Control|RH Control|Drying & Caking Prevention|Environmental Control|Dehumidification)\s*$/i,
        "",
      )
      .trim() || title
  );
}
