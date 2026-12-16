import { useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Expand, Mail, MapPin, Send } from 'lucide-react';
import { siteData } from '../lib/site';
import {
  EditorialReveal,
  FadeRise,
  InkRule,
  PageShell,
} from '../components/MotionPrimitives';
import { Lightbox } from '../components/Lightbox';

export function AboutPage() {
  const collageUrl =
    'https://fotos.rapsodiaveusliteraries.com/imatges/collagequisomredm.png';

  const [lightboxOpen, setLightboxOpen] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Contacte web Rapsòdia — ${name || 'Visitant'}`
    );
    const body = encodeURIComponent(
      `Nom: ${name}\nCorreu: ${email}\n\nMissatge:\n${message}`
    );
    window.location.href = `mailto:${siteData.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <PageShell className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-8 sm:pt-14">
      <div className="max-w-3xl">
        <div className="font-mono-archival text-[11px] tracking-[0.22em] text-[#8C2D1F] uppercase">
          L&apos;Associació · Olot · Des de 2005
        </div>
        <h1 className="mt-3 font-display text-5xl leading-[0.95] text-[#161412] sm:text-7xl">
          <EditorialReveal>Qui som</EditorialReveal>
        </h1>
      </div>

      <InkRule strong className="mt-8" />

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Story + Collage */}
        <div className="space-y-8 lg:col-span-6">
          <FadeRise>
            <div className="space-y-5 font-serif-editorial text-lg leading-[1.82] text-[#2A2622]">
              <p>
                <strong>Rapsòdia Veus Literàries</strong> neix el 2005 amb la
                voluntat d&apos;aglutinar els rapsodes de la nostra comarca per
                donar a conèixer autors de totes les disciplines literàries.
              </p>
              <p>
                Organitzem el <em>Concurs de Poesia Eròtica d&apos;Olot</em>,
                recitals poètics i musicals, narracions, presentacions de
                llibres i lectures dramatitzades arreu de la Garrotxa, amb seu
                habitual dels nostres cicles al Centre «Els Catòlics»
                d&apos;Olot.
              </p>
              <p>
                Si ens vols conèixer, proposar una col·laboració o tens ganes
                d&apos;unir-te a nosaltres, escriu-nos a través del formulari o
                envia un correu electrònic directament.
              </p>
            </div>
          </FadeRise>

          {/* Direct contact details */}
          <div className="space-y-3 border-y border-[#D4CBB9] py-6 text-sm text-[#35302B]">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#8C2D1F]" />
              <a
                href={`mailto:${siteData.email}`}
                className="font-mono-archival text-xs tracking-wide text-[#161412] hover:text-[#8C2D1F] hover:underline"
              >
                {siteData.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[#8C2D1F]" />
              <span>{siteData.address}</span>
            </div>
          </div>

          {/* Collage portrait */}
          <div className="border border-[#161412] bg-[#FAF7F1] p-3">
            <button
              type="button"
              onClick={() => setLightboxOpen(0)}
              className="group relative block w-full overflow-hidden border border-[#E4DCCD] bg-[#EAE2D3]"
            >
              <img
                src={collageUrl}
                alt="Collage de membres de Rapsòdia Veus Literàries"
                className="mx-auto max-h-[420px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 bottom-3 flex items-center gap-1.5 border border-[#161412] bg-[#FAF7F1] px-2.5 py-1 font-mono-archival text-[10px] tracking-wider text-[#161412] uppercase opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-3 w-3" />
                <span>Ampliar</span>
              </span>
            </button>
            <div className="mt-2.5 font-serif-editorial text-xs italic text-[#585249]">
              Les veus de Rapsòdia Veus Literàries · Olot
            </div>
          </div>
        </div>

        {/* Right Editorial Contact Form */}
        <div className="lg:col-span-6">
          <div className="border border-[#161412] bg-[#FAF7F1] p-6 sm:p-9">
            <div className="font-mono-archival text-[11px] tracking-[0.2em] text-[#8C2D1F] uppercase">
              Formulari de Contacte
            </div>
            <h2 className="mt-2 font-display text-4xl text-[#161412]">
              Escriu-nos
            </h2>
            <p className="mt-2 font-serif-editorial text-sm text-[#585249]">
              En enviar el formulari s&apos;obrirà el teu client de correu amb
              el missatge adreçat a{' '}
              <span className="font-mono-archival text-xs text-[#161412]">
                {siteData.email}
              </span>
              .
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-archival text-[11px] tracking-widest text-[#585249] uppercase"
                >
                  Nom *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="El teu nom i cognoms"
                  className="mt-2 w-full border border-[#D4CBB9] bg-[#F4EFE6] px-4 py-3 font-serif-editorial text-base text-[#161412] placeholder-[#847C70] outline-none transition-colors focus:border-[#161412]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-archival text-[11px] tracking-widest text-[#585249] uppercase"
                >
                  Correu electrònic *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nom@exemple.cat"
                  className="mt-2 w-full border border-[#D4CBB9] bg-[#F4EFE6] px-4 py-3 font-serif-editorial text-base text-[#161412] placeholder-[#847C70] outline-none transition-colors focus:border-[#161412]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-archival text-[11px] tracking-widest text-[#585249] uppercase"
                >
                  Missatge *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Explica'ns en què podem ajudar-te, si vols unir-te com a rapsode o proposar un recital..."
                  className="mt-2 w-full resize-y border border-[#D4CBB9] bg-[#F4EFE6] px-4 py-3 font-serif-editorial text-base text-[#161412] placeholder-[#847C70] outline-none transition-colors focus:border-[#161412]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 border border-[#161412] bg-[#161412] px-6 py-3.5 font-mono-archival text-xs tracking-[0.18em] text-[#F4EFE6] uppercase transition-colors hover:border-[#8C2D1F] hover:bg-[#8C2D1F]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Enviar missatge</span>
              </button>

              {submitted && (
                <div className="flex items-center gap-2 border border-[#8C2D1F] bg-[#F4EFE6] px-4 py-3 font-serif-editorial text-sm text-[#161412]">
                  <Check className="h-4 w-4 text-[#8C2D1F]" />
                  <span>
                    Correu preparat. Si no s&apos;ha obert automàticament,
                    escriu-nos directament a {siteData.email}.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <Lightbox
        images={[
          {
            src: collageUrl,
            fullSrc: collageUrl,
            alt: 'Rapsòdia Veus Literàries · Membres de l’associació',
          },
        ]}
        index={lightboxOpen}
        onClose={() => setLightboxOpen(null)}
        onNavigate={setLightboxOpen}
      />
    </PageShell>
  );
}
