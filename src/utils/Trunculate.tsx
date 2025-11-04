export function Trunculate(text: string, limit: number = 18): string {
  if (text.length <= limit) {
    return text;
  }
  return text.slice(0, limit).trimEnd() + "...";
}
