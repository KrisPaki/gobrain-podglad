// Strona tylko w podglądzie: pytania do Anety w prostej formie, z wyborem odpowiedzi.
import { useEffect, useState } from "react";
import { SEO } from "@/components/SEO";
import { Section, H2, Lead } from "@/components/site/kit";
import { DECISIONS } from "@/config/decisions";
import { gb } from "@/components/site/brand";

type Answers = Record<number, { choice?: string; note?: string }>;
const KEY = "gobrain-decyzje-v1";

export default function DecisionsPage() {
  const [answers, setAnswers] = useState<Answers>({});
  const [copied, setCopied] = useState(false);
  useEffect(() => { try { setAnswers(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { /* brak zapisu */ } }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(answers)); } catch { /* tryb prywatny */ } }, [answers]);
  const set = (id: number, patch: Answers[number]) => setAnswers((a) => ({ ...a, [id]: { ...a[id], ...patch } }));

  const summary = DECISIONS.map((d) => {
    const a = answers[d.id] ?? {};
    return `${d.id}. ${d.title}\nOdpowiedź: ${a.choice ?? "(brak)"}${a.note ? `\nUwagi: ${a.note}` : ""}`;
  }).join("\n\n");
  const done = DECISIONS.filter((d) => answers[d.id]?.choice).length;

  async function copy() {
    try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 3000); } catch { setCopied(false); }
  }

  return (
    <>
      <SEO title="Pytania do decyzji" description="Lista spraw do potwierdzenia przed publikacją nowej strony GoBrain." canonical="/do-decyzji" noindex />
      <Section className="pt-28 md:pt-32">
        <H2>Pytania do decyzji</H2>
        <Lead>W kilku miejscach strona mówi różne rzeczy o tym samym. Przy każdym pytaniu widać, co jest gdzie napisane. Wystarczy zaznaczyć odpowiedź – na końcu można wysłać wszystko jednym przyciskiem.</Lead>
        <p className="mt-4 text-sm font-semibold text-slate-700">Odpowiedziano: {gb(done)} z {gb(DECISIONS.length)}. Odpowiedzi zapisują się w tej przeglądarce – można wrócić później.</p>

        <ol className="mt-10 space-y-8">
          {gb(DECISIONS.map((d) => (
            <li key={d.id} id={`pytanie-${d.id}`} className="scroll-mt-24 rounded-3xl border-2 border-amber-300 bg-amber-50/60 p-6 md:p-8">
              <h3 className="text-xl font-extrabold text-slate-900">{gb(d.id)}. {gb(d.title)}</h3>
              <table className="mt-4 w-full text-sm">
                <caption className="sr-only">Co jest napisane w różnych miejscach</caption>
                <tbody>
                  {gb(d.conflict.map((c, i) => (
                    <tr key={i} className="border-t border-amber-200 align-top">
                      <th scope="row" className="py-2 pr-4 text-left font-medium text-slate-500 w-2/5">{gb(c.where)}</th>
                      <td className="py-2 font-semibold text-slate-900">{gb(c.says)}</td>
                    </tr>
                  )))}
                </tbody>
              </table>
              <fieldset className="mt-5">
                <legend className="font-bold text-slate-900">{gb(d.question)}</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {gb(d.options.map((o) => {
                    const on = answers[d.id]?.choice === o;
                    return (
                      <label key={o} className={`cursor-pointer rounded-xl border-2 px-4 py-2 text-sm font-semibold transition-colors ${on ? "border-primary bg-primary text-white" : "border-slate-300 bg-white text-slate-800 hover:border-primary"}`}>
                        <input type="radio" name={`d${d.id}`} value={o} checked={on} onChange={() => set(d.id, { choice: o })} className="sr-only" />
                        {gb(o)}
                      </label>
                    );
                  }))}
                </div>
              </fieldset>
              <label className="mt-4 block text-sm font-medium text-slate-700">
                Uwagi (opcjonalnie)
                <textarea value={answers[d.id]?.note ?? ""} onChange={(e) => set(d.id, { note: e.target.value })} rows={2} className="mt-1 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm" />
              </label>
              {gb(d.note && <p className="mt-3 text-sm text-slate-600">ℹ️ {gb(d.note)}</p>)}
            </li>
          )))}
        </ol>

        <div className="mt-12 rounded-3xl bg-slate-900 p-8 text-white">
          <h3 className="text-2xl font-bold">Wyślij odpowiedzi</h3>
          <p className="mt-2 text-white/80">Przycisk otworzy Twoją pocztę z gotową wiadomością. Wystarczy wpisać adres Krystiana i kliknąć „Wyślij”.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href={`mailto:?subject=${encodeURIComponent("GoBrain – odpowiedzi na pytania")}&body=${encodeURIComponent(summary)}`} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-orange-500 px-6 font-semibold hover:bg-orange-600">Otwórz e-mail z odpowiedziami</a>
            <button type="button" onClick={copy} className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-white/40 px-6 font-semibold hover:border-white">{gb(copied ? "Skopiowano ✓" : "Skopiuj odpowiedzi")}</button>
          </div>
        </div>
      </Section>
    </>
  );
}
