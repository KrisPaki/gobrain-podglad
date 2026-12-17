// Wysyłka formularzy. Na gobrain.pl (WordPress) trafia do endpointu wtyczki gobrain-editor,
// który wysyła e-mail do skrzynki ustawionej w panelu GoBrain i potwierdzenie do nadawcy.
// W statycznym podglądzie (GitHub Pages) nie ma serwera – formularz uczciwie o tym informuje.
export type FormKind = "kontakt" | "provider" | "karta-mowy-warsztat";
export type SendResult = { ok: true } | { ok: false; preview: boolean; error?: string };

export const FALLBACK_EMAIL = "gobrainterapeuta@gmail.com";

export async function sendForm(kind: FormKind, fields: Record<string, string>): Promise<SendResult> {
  const cms = typeof window !== "undefined" ? (window as any).GoBrainCMS : undefined;
  const endpoint: string | undefined = cms?.forms?.endpoint;
  if (!endpoint) return { ok: false, preview: true };
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-WP-Nonce": cms.forms.nonce ?? "" },
      body: JSON.stringify({ kind, fields }),
    });
    if (res.ok) return { ok: true };
    const data = await res.json().catch(() => ({}));
    return { ok: false, preview: false, error: data?.message };
  } catch {
    return { ok: false, preview: false };
  }
}

export function formDataToObject(form: HTMLFormElement): Record<string, string> {
  const out: Record<string, string> = {};
  new FormData(form).forEach((v, k) => { out[k] = String(v); });
  return out;
}
