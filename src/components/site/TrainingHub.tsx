// Zakładka Szkolenia: webinary, warsztat Karta Mowy, otwarte szkolenie Provider (mail Anety, punkt 3).
import { useState } from "react";
import { Section, H2, Lead, BuyButton, GhostButton, DecisionNote, Card } from "@/components/site/kit";
import { WEBINARS, PROVIDER_EVENT, KARTA_MOWY_WORKSHOP } from "@/config/trainings";
import { sendForm, formDataToObject, type SendResult } from "@/lib/forms";
import FormStatus, { Honeypot } from "@/components/FormStatus";
import { Play, CalendarDays, MapPin, ExternalLink } from "lucide-react";
import { gb } from "@/components/site/brand";

/** Film z YouTube ładuje się dopiero po kliknięciu (bez ciasteczek YouTube przed zgodą). */
function LazyVideo({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-900">
      {gb(on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 flex items-center justify-center" aria-label={`Odtwórz: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-lg group-hover:scale-105 transition-transform"><Play className="h-7 w-7 text-primary ml-1" aria-hidden="true" /></span>
          <span className="absolute bottom-2 left-2 right-2 text-left text-[11px] text-white/80">Po kliknięciu film wczyta się z YouTube.</span>
        </button>
      ))}
    </div>
  );
}

function KartaMowyForm() {
  const [result, setResult] = useState<SendResult | null>(null);
  const [sending, setSending] = useState(false);
  return (
    <form
      className="relative space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = e.currentTarget;
        setSending(true);
        const r = await sendForm("karta-mowy-warsztat", formDataToObject(f));
        setSending(false);
        setResult(r);
        if (r.ok) f.reset();
      }}
    >
      <Honeypot />
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm font-medium text-slate-700">Imię i nazwisko*<input name="name" required className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" /></label>
        <label className="block text-sm font-medium text-slate-700">E-mail*<input name="email" type="email" required className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" /></label>
        <label className="block text-sm font-medium text-slate-700">Telefon<input name="phone" type="tel" className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" /></label>
        <label className="block text-sm font-medium text-slate-700">Zawód / specjalizacja<input name="zawod" className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" /></label>
      </div>
      <label className="block text-sm font-medium text-slate-700">Uwagi<textarea name="message" rows={3} className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" /></label>
      <label className="flex gap-3 text-sm text-slate-600"><input type="checkbox" name="zgoda" value="tak" required className="mt-1" />Wyrażam zgodę na przetwarzanie moich danych w celu obsługi zgłoszenia na warsztat (zgodnie z polityką prywatności).*</label>
      {gb(result?.ok ? <div role="status" className="rounded-xl border border-green-300 bg-green-50 p-4 text-sm text-green-900">Dziękujemy! Zgłoszenie przyjęte. Potwierdzenie wysłaliśmy na Twój adres e-mail.</div> : <FormStatus result={result} />)}
      <button type="submit" disabled={sending} className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-orange-500 px-6 font-semibold text-white hover:bg-orange-600 disabled:opacity-60">{gb(sending ? "Wysyłanie…" : "Wyślij zgłoszenie na warsztat")}</button>
    </form>
  );
}

export default function TrainingHub({ onProviderForm }: { onProviderForm: () => void }) {
  const ev = PROVIDER_EVENT;
  return (
    <>
      {/* Otwarte szkolenie Provider */}
      <Section id="provider">
        <H2>Otwarte szkolenie Provider <span className="gb-word">GoBrain</span></H2>
        <Card className="mt-6 border-2 border-primary/30">
          <div className="flex flex-col md:flex-row md:items-center gap-6 justify-between">
            <div className="space-y-2">
              <p className="flex items-center gap-2 text-xl font-bold text-slate-900"><CalendarDays className="h-6 w-6 text-primary" aria-hidden="true" /><time dateTime={ev.dateISO}>{gb(ev.date)}</time> · {gb(ev.city)}</p>
              <p className="flex items-center gap-2 text-slate-600"><MapPin className="h-5 w-5 text-primary" aria-hidden="true" />{gb(ev.place)}</p>
              <p className="text-sm text-slate-500">Dokładną lokalizację i aktywny link do zapisów opublikujemy po potwierdzeniu sali i uruchomieniu formularza.</p>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              {gb(ev.signupUrl ? (
                <BuyButton href={ev.signupUrl}>Zapisz się na szkolenie</BuyButton>
              ) : (
                <span className="inline-flex min-h-12 items-center justify-center rounded-xl bg-slate-200 px-6 font-semibold text-slate-500" aria-disabled="true">Zapisy wkrótce</span>
              ))}
              <button type="button" onClick={onProviderForm} className="font-semibold text-primary hover:underline">Zostaw kontakt – damy znać o zapisach</button>
            </div>
          </div>
        </Card>
      </Section>

      {/* Webinary */}
      <Section tone="soft" id="webinary">
        <H2>Bezpłatne webinary</H2>
        <Lead>Obejrzyj nagrania webinarów prowadzonych przez specjalistów współpracujących z <span className="gb-word">GoBrain</span>.</Lead>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gb(WEBINARS.map((w) => (
            <Card key={w.youtube} className="flex flex-col p-4">
              <LazyVideo id={w.youtube} title={w.title} />
              <h3 className="mt-4 font-bold text-slate-900 leading-snug">{gb(w.title)}</h3>
              <p className="mt-1 text-sm text-slate-500">{gb(w.speaker)}</p>
              <div className="mt-auto pt-5 flex flex-col gap-2">
                {gb(w.webtolearn ? (
                  <GhostButton href={w.webtolearn}><ExternalLink className="h-4 w-4" aria-hidden="true" />Obejrzyj w WebToLearn</GhostButton>
                ) : (
                  <GhostButton href={`https://www.youtube.com/watch?v=${w.youtube}`}><ExternalLink className="h-4 w-4" aria-hidden="true" />Obejrzyj na YouTube</GhostButton>
                ))}
                <BuyButton href="#provider">Zapisz się na szkolenie</BuyButton>
              </div>
            </Card>
          )))}
        </div>
        <DecisionNote id={11} />
      </Section>

      {/* Warsztat Karta Mowy */}
      <Section id="warsztat-karta-mowy">
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <H2>Warsztat Karta Mowy</H2>
            <Lead>Zgłoś się na warsztat z pracy z Kartą Mowy <span className="gb-word">GoBrain</span>. Po wysłaniu formularza otrzymasz potwierdzenie e-mailem.</Lead>
            <p className="mt-4 flex items-center gap-2 font-semibold text-slate-800"><CalendarDays className="h-5 w-5 text-primary" aria-hidden="true" />{gb(KARTA_MOWY_WORKSHOP.date || "Termin wkrótce")}</p>
            <DecisionNote id={12} />
          </div>
          <Card><KartaMowyForm /></Card>
        </div>
      </Section>
    </>
  );
}
