/**
 * Parses a TSV string into an array of objects,
 * using the first row as header keys.
 */
export function parseTsv(tsvString) {
  const lines = tsvString.replace(/\r\n/g, '\n').trim().split('\n');
  if (lines.length < 2) return [];

  const headers = lines[0].split('\t').map(h => h.trim());

  return lines.slice(1).map(line => {
    const values = line.split('\t');
    const row = {};
    headers.forEach((header, index) => {
      row[header] = (values[index] || '').trim();
    });
    return row;
  });
}
