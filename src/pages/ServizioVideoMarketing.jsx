import ServizioPage from './ServizioPage'

export default function ServizioVideoMarketing() {
  return (
    <ServizioPage
      num="01"
      titleMain="Video Marketing"
      titleEm="organico."
      intro="Un metodo testato su 3 milioni di visualizzazioni reali. Trasformiamo il tuo brand in una macchina di contenuti che porta clienti. Gratis. Ogni singolo giorno."
      problema={{
        headline: "Pubblichi video,",
        headlineEm: "non succede niente.",
        body: [
          "Conosciamo la sensazione. Hai seguito i corsi, fatto i reels, scritto le caption virali secondo le guru di TikTok. I numeri sono ridicoli, le views partono da 50 e finiscono a 200. Ti guardi intorno: i tuoi competitor invece fatturano. Ti chiedi: cosa mi manca?",
          "Ti manca un <strong>metodo</strong>. I video che funzionano non sono creatività casuale. Sono il risultato di strategia + esecuzione + iterazione. Tre cose che richiedono tempo, competenza e strumenti che tu probabilmente non hai."
        ]
      }}
      offerta={{
        headline: "Script, riprese,",
        headlineEm: "pubblicazione.",
        intro: "Ti togliamo tutto dalle mani tranne la parte davanti alla camera. Tu registri, noi facciamo il resto.",
        list: [
          "<strong>Strategia contenuti</strong> — piano editoriale mensile con obiettivi misurabili",
          "<strong>Script pronti all'uso</strong> — ogni video ha un hook calibrato, un arco narrativo, una CTA",
          "<strong>Riprese in studio</strong> — a Treviso, con attrezzatura pro, audio pulito, multicam",
          "<strong>Editing professionale</strong> — ritmo, grafica, sottotitoli, adattamento multi-formato",
          "<strong>Pubblicazione gestita</strong> — calendario, orari ottimizzati, community management",
          "<strong>Reporting mensile</strong> — views, engagement, richieste generate, costo per richiesta"
        ]
      }}
      cta={{
        headline: "4 video al mese,",
        headlineEm: "zero scuse.",
        subline: "Un pacchetto pensato per imprenditori che vogliono risultati senza diventare videomaker. Prenota una call, valutiamo insieme se questo servizio fa per te."
      }}
    />
  )
}
