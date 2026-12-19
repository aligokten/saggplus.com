/**
 * Hizmet sayfası metinleri panelde düz yazı olarak girilir. Biçim:
 *   ## Ara başlık
 *   - madde
 *   Boş satırla ayrılan düz paragraflar
 * Sık sorulan sorular ayrı alanda "S: soru" ve "C: cevap" satırlarıyla yazılır.
 */
export type TextBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

export function parseBlocks(source: string): TextBlock[] {
  const blocks: TextBlock[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length) blocks.push({ type: "paragraph", text: paragraph.join(" ") });
    paragraph = [];
  };

  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      flush();
    } else if (line.startsWith("## ")) {
      flush();
      blocks.push({ type: "heading", text: line.slice(3).trim() });
    } else if (/^[-•*]\s+/.test(line)) {
      flush();
      const item = line.replace(/^[-•*]\s+/, "");
      const last = blocks[blocks.length - 1];
      if (last?.type === "list") last.items.push(item);
      else blocks.push({ type: "list", items: [item] });
    } else {
      paragraph.push(line);
    }
  }
  flush();
  return blocks;
}

export type FaqItem = { question: string; answer: string };

export function parseFaq(source: string): FaqItem[] {
  const items: FaqItem[] = [];
  let current: FaqItem | null = null;
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const q = line.match(/^S\s*[:.)]\s*(.+)$/i);
    const a = line.match(/^C\s*[:.)]\s*(.+)$/i);
    if (q) {
      current = { question: q[1], answer: "" };
      items.push(current);
    } else if (current) {
      current.answer = [current.answer, a ? a[1] : line].filter(Boolean).join(" ");
    }
  }
  return items.filter((i) => i.question && i.answer);
}
