/**
 * Ziyaretçinin analitik çerez tercihi. Tarayıcıda saklanır; sunucuya gönderilmez.
 * "" = henüz seçim yapılmadı.
 */
export type CookieChoice = "" | "kabul" | "ret";

const KEY = "sagg-cerez-tercihi";
const listeners = new Set<() => void>();
// Tarayıcı depolamaya izin vermiyorsa tercih yalnızca bu sayfa açıkken hatırlanır.
let memory: CookieChoice = "";

export function subscribeCookieChoice(cb: () => void): () => void {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

export function getCookieChoice(): CookieChoice {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "kabul" || v === "ret" ? v : memory;
  } catch {
    return memory;
  }
}

export function setCookieChoice(choice: CookieChoice): void {
  memory = choice;
  try {
    if (choice) window.localStorage.setItem(KEY, choice);
    else window.localStorage.removeItem(KEY);
  } catch {
    // depolama kapalı: bellekteki değer kullanılır
  }
  listeners.forEach((cb) => cb());
}

/** Google Analytics 4 ölçüm kimliği biçimi: G-XXXXXXXXXX */
export function normalizeGaId(value: unknown): string {
  const id = typeof value === "string" ? value.trim().toUpperCase() : "";
  return /^G-[A-Z0-9]{4,20}$/.test(id) ? id : "";
}
