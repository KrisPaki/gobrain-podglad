import type { SendResult } from "@/lib/forms";
import { FALLBACK_EMAIL } from "@/lib/forms";

/** Komunikat po wysłaniu formularza – nigdy nie udaje sukcesu. */
export default function FormStatus({ result }: { result: SendResult | null }) {
  if (!result || result.ok) return null;
  if (result.preview)
    return (
      <div role="status" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <strong>To jest wersja podglądowa.</strong> Formularz zacznie wysyłać zgłoszenia po przeniesieniu strony na gobrain.pl.
        Do tego czasu napisz na <a className="underline font-semibold" href={`mailto:${FALLBACK_EMAIL}`}>{FALLBACK_EMAIL}</a>.
      </div>
    );
  return (
    <div role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
      Nie udało się wysłać formularza{result.error ? ` (${result.error})` : ""}. Spróbuj ponownie albo napisz na{" "}
      <a className="underline font-semibold" href={`mailto:${FALLBACK_EMAIL}`}>{FALLBACK_EMAIL}</a>.
    </div>
  );
}

/** Ukryte pole-pułapka na boty. Człowiek go nie widzi i nie wypełnia. */
export function Honeypot() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
      <label>Nie wypełniaj tego pola<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
