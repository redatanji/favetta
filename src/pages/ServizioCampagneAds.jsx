import ServizioPage from './ServizioPage'

export default function ServizioCampagneAds() {
  return (
    <ServizioPage
      num="02"
      titleMain="Campagne Ads"
      titleEm="che vendono."
      intro="Meta, Google, TikTok, LinkedIn. Campagne pubblicitarie pensate per generare richieste qualificate. Non per gonfiare like. Non per inseguire metriche di vanità."
      problema={{
        headline: "Budget bruciato,",
        headlineEm: "zero ritorni.",
        body: [
          "Le agenzie ads ti parlano di CTR, CPM, ROAS. Tu vedi solo i soldi che escono dal conto ogni mese senza che ne rientrino. Ti hanno promesso risultati entro 30 giorni, sei al sesto mese e stai ancora aspettando.",
          "Il problema quasi mai sono le piattaforme. Il problema è che <strong>stanno comprando traffico senza una strategia di conversione</strong>. Non basta far cliccare: bisogna vendere. E vendere richiede un sistema, non solo un set ads."
        ]
      }}
      offerta={{
        headline: "Traffico qualificato,",
        headlineEm: "pronto a comprare.",
        intro: "Strutturiamo le campagne in modo da portare a te solo persone già tiepide, pronte a diventare clienti. Niente ottimizzazione per clic casuali.",
        list: [
          "<strong>Audit della situazione attuale</strong> — se stai già facendo ads, partiamo da lì",
          "<strong>Strategia funnel</strong> — TOF/MOF/BOF con messaggi calibrati a ogni fase",
          "<strong>Creatività ads</strong> — video e immagini che spostano l'ago, non che ingombrano il feed",
          "<strong>Setup tecnico</strong> — pixel, conversioni, CRM tracking, attribuzione multi-touch",
          "<strong>Ottimizzazione continua</strong> — monitoring giornaliero, A/B testing sistematico",
          "<strong>Report settimanali</strong> — numeri chiari, niente grafici decorativi, niente gergo"
        ]
      }}
      cta={{
        headline: "Quanto spendi e quanto",
        headlineEm: "incassi?",
        subline: "Prima di proporti qualcosa, vogliamo capire i tuoi numeri reali. Call di 30 minuti per analizzare gratis la tua situazione pubblicitaria attuale."
      }}
    />
  )
}
