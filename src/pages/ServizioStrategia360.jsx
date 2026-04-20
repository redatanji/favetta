import ServizioPage from './ServizioPage'

export default function ServizioStrategia360() {
  return (
    <ServizioPage
      num="03"
      titleMain="Strategia"
      titleEm="360°."
      intro="Il pacchetto completo. Per aziende strutturate che vogliono smettere di fare cose a pezzi e iniziare ad avere un sistema coordinato. Un'agenzia, un referente, una direzione."
      problema={{
        headline: "Troppi fornitori,",
        headlineEm: "zero coordinamento."
        ,
        body: [
          "Hai l'agenzia ads che va per conto suo. Il videomaker che non sa cosa stanno facendo i commerciali. Il copywriter che non parla col designer. Il social media manager che vive su un altro pianeta. E tu, imprenditore, a coordinare sette persone diverse invece di fare l'imprenditore.",
          "Il risultato sono <strong>messaggi incoerenti, budget sprecato, tempo buttato in meeting di allineamento</strong>. E un brand che parla con quindici voci diverse a seconda del canale. I tuoi clienti si confondono. I tuoi competitor ringraziano."
        ]
      }}
      offerta={{
        headline: "Un solo team,",
        headlineEm: "tutto coordinato.",
        intro: "Un pacchetto pensato per aziende che fatturano dai 500K in su. Un referente, un piano strategico, un team che lavora come fosse interno tuo.",
        list: [
          "<strong>Brand strategy</strong> — posizionamento, tono di voce, narrativa unificata",
          "<strong>Video marketing organico</strong> — il tuo feed diventa la tua forza vendita",
          "<strong>Campagne ads multi-canale</strong> — Meta, Google, TikTok, LinkedIn coordinate",
          "<strong>Funnel &amp; CRM</strong> — ogni lead tracciato, nessuna opportunità persa",
          "<strong>Automazioni marketing</strong> — email, WhatsApp, remarketing integrati",
          "<strong>Referente dedicato</strong> — una persona che conosce il tuo business, zero call inutili",
          "<strong>Revisione strategica trimestrale</strong> — con Alessandro in persona, nel nostro ufficio"
        ]
      }}
      cta={{
        headline: "Parliamone.",
        headlineEm: "Seriamente.",
        subline: "Questo servizio non è per tutti. Prima di mandare un preventivo valutiamo se il tuo business può beneficiarne davvero. 45 minuti di call, zero pressing commerciale."
      }}
    />
  )
}
