/** Quote a literal LIKE value at both the SQL pattern and PostgREST grammar layers. */
export function catalogSearchExpression(keyword: string): string {
  const pattern = `%${keyword.replace(/[\\%_]/g, "\\$&")}%`;
  const quoted = `"${pattern.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
  return `title.ilike.${quoted},subject_name.ilike.${quoted}`;
}

export function matchesCatalogKeyword(document: { title: string; subject_name: string }, keyword: string): boolean {
  const literal = keyword.toLowerCase();
  return document.title.toLowerCase().includes(literal) || document.subject_name.toLowerCase().includes(literal);
}
