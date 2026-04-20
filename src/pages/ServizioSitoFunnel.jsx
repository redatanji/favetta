import ServizioPage from './ServizioPage'

export default function ServizioSitoFunnel() {
  return (
    <ServizioPage
      num="04"
      titleMain="Sito &amp;"
      titleEm="funnel."
      intro="Siti web che non sono brochure digitali, ma strumenti di vendita. Landing page che convertono. Funnel di acquisizione strutturati. Dove i tuoi visitatori diventano clienti paganti."
      problema={{
        headline: "Un sito bello,",
        headlineEm: "ma muto.",
        body: [
          "Hai speso 5.000€ per un sito. Bellissimo. Ma non ti porta clienti. Le persone entrano, guardano, escono. Zero richieste. Zero contatti. Zero vendite. Il web designer ti ha consegnato un capolavoro estetico, peccato che non convinca nessuno ad alzare il telefono.",
          "Il motivo è semplice: <strong>un sito non è arte, è uno strumento commerciale</strong>. E costruirlo richiede competenze di copy, UX, psicologia della conversione, SEO tecnica. Non solo di design. Noi sappiamo fare entrambe le cose."
        ]
      }}
      offerta={{
        headline: "Estetica che convince,",
        headlineEm: "struttura che vende.",
        intro: "Siti e landing costruiti per generare richieste qualificate. Dal primo scroll alla form di contatto, ogni elemento è pensato per portare il visitatore un passo più vicino all'acquisto.",
        list: [
          "<strong>Analisi e architettura</strong> — mappiamo il percorso utente prima di disegnare",
          "<strong>Copy che converte</strong> — scritto dal nostro team, non riciclato da un template",
          "<strong>Design premium</strong> — coerente col tuo brand, competitivo col tuo settore",
          "<strong>Sviluppo tecnico</strong> — veloce, SEO-ready, mobile-first, zero plugin inutili",
          "<strong>Landing page specifiche</strong> — per ogni campagna ads, per ogni servizio",
          "<strong>Funnel integrato</strong> — collegato al tuo CRM, tracking conversioni, automazioni",
          "<strong>Manutenzione mensile</strong> — opzionale, per chi vuole tenere il sito vivo e aggiornato"
        ]
      }}
      cta={{
        headline: "Il tuo sito attuale",
        headlineEm: "sta vendendo?",
        subline: "Se la risposta è no, o non lo sai, o non sei sicuro — è il momento di rifarlo. Mandaci l'URL, lo analizziamo gratis e ti diciamo cosa non funziona."
      }}
    />
  )
}
