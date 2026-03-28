// ── Moduli / Libri ──
const MODULES = [
  {
    id: 'dotcom',
    num: '01',
    title: 'DotCom Secrets',
    subtitle: 'Funnels & Value Ladder',
    level: 'BASE',
    levelColor: 'text-tertiary bg-tertiary/10',
    questionsPerRound: 10,
    time: '~8 MIN',
    xpReward: 300,
    unlockReq: null,
    descr: 'Costruisci il tuo funnel perfetto partendo dalla Value Ladder e dalla Formula Segreta.',
    icon: 'filter_none',
  },
  {
    id: 'expert',
    num: '02',
    title: 'Expert Secrets',
    subtitle: 'Mass Movement & Authority',
    level: 'INTERMEDIO',
    levelColor: 'text-primary bg-primary/10',
    questionsPerRound: 10,
    time: '~8 MIN',
    xpReward: 400,
    unlockReq: 'dotcom',
    unlockLabel: 'Completa 5 quiz perfetti su DotCom Secrets',
    descr: 'Diventa un esperto, crea un movimento di massa e vendi con il Perfect Webinar.',
    icon: 'military_tech',
  },
  {
    id: 'traffic',
    num: '03',
    title: 'Traffic Secrets',
    subtitle: 'Dream 100 & Piattaforme',
    level: 'AVANZATO',
    levelColor: 'text-[#22c55e] bg-[#22c55e]/10',
    questionsPerRound: 10,
    time: '~8 MIN',
    xpReward: 500,
    unlockReq: 'expert',
    unlockLabel: 'Completa 5 quiz perfetti su Expert Secrets',
    descr: 'Riempi i tuoi funnel con traffico illimitato da ogni piattaforma usando il Dream 100.',
    icon: 'trending_up',
  }
];

// ─────────────────────────────────────────────
// QUIZ: 20 domande per modulo (pool)
// Ogni quiz ne pesca 10 senza ripetizioni finché
// il pool non è esaurito, poi ripartenza.
// ─────────────────────────────────────────────
const QUIZ_DATA = {

  // ── DOTCOM SECRETS – 20 domande ──
  dotcom: [
    // 0
    {
      q: 'Qual è il corretto ordine della Value Ladder?',
      opts: [
        'High-ticket → Core Offer → Tripwire → Lead Magnet',
        'Lead Magnet → Tripwire → Core Offer → High-ticket / Continuity',
        'Core Offer → Lead Magnet → Continuity → High-ticket',
        'Tripwire → Lead Magnet → Core Offer → High-ticket'
      ],
      a: 1,
      exp: 'La Value Ladder scala progressivamente: Lead Magnet (gratuito), Tripwire (basso costo), Core Offer, poi High-ticket/Continuity.'
    },
    // 1
    {
      q: 'Nella "Formula Segreta" di Brunson, quale è la PRIMA domanda?',
      opts: [
        'Qual è la mia Value Ladder?',
        'Dove si raduna il mio cliente ideale?',
        'Chi è il mio cliente ideale (Avatar)?',
        'Quale tipo di funnel devo usare?'
      ],
      a: 2,
      exp: 'La sequenza è: 1) Chi? 2) Dove? 3) Quale esca? 4) Quale risultato? Senza un Avatar preciso qualsiasi strategia è cieca.'
    },
    // 2
    {
      q: 'Quale funnel è ideale per vendere prodotti da €500 a €2.000?',
      opts: [
        'Lead Funnel (Optin a due step)',
        'Book Funnel',
        'Perfect Webinar Funnel',
        'High-Ticket Application Funnel'
      ],
      a: 2,
      exp: 'Il Perfect Webinar Funnel è la macchina da vendita per mid-to-high ticket: in 90 minuti rompe le 3 credenze, costruisce lo Stack e chiude con urgenza.'
    },
    // 3
    {
      q: 'Che cosa è un "Tripwire" nella Value Ladder?',
      opts: [
        'Una trappola per eliminare i clienti non idonei',
        'Un\'offerta a basso costo (€7-€47) che converte prospect in clienti paganti',
        'Un funnel a tre step per il traffico freddo',
        'Una tecnica di retargeting su Facebook'
      ],
      a: 1,
      exp: 'Il Tripwire cambia la relazione: chi ha pagato €7 è psicologicamente diverso da chi non ha mai pagato. Non è un centro di profitto ma di acquisizione clienti.'
    },
    // 4
    {
      q: 'Quali sono i 4 elementi dell\'"Attractive Character"?',
      opts: [
        'Brand, Prodotto, Prezzo, Promozione',
        'Hook, Story, Offer, Close',
        'Backstory, Parabole, Imperfezioni, Polarità',
        'Leader, Avventuriero, Guru, Eroe'
      ],
      a: 2,
      exp: 'L\'AC si costruisce con: Backstory (storia di trasformazione), Parabole (storie che insegnano), Imperfezioni (ti rendono umano), Polarità (posizioni nette).'
    },
    // 5
    {
      q: 'Qual è la differenza chiave tra traffico "Cold" e "Hot"?',
      opts: [
        'Il cold è organico, l\'hot è a pagamento',
        'Il cold non ti conosce; l\'hot è già tuo cliente o fan',
        'Il cold arriva da Google, l\'hot da Facebook',
        'Il cold converte di più perché è nuovo pubblico'
      ],
      a: 1,
      exp: 'Cold = non ti conosce (serve fiducia prima). Warm = ti ha visto ma non ha comprato. Hot = cliente esistente. Ognuno richiede messaggi e funnel diversi.'
    },
    // 6
    {
      q: 'Come si chiama la sequenza email che Brunson usa per i nuovi iscritti?',
      opts: [
        'Daily Seinfeld Sequence',
        'Soap Opera Sequence',
        'Broadcast Campaign',
        'Autoresponder Drip'
      ],
      a: 1,
      exp: 'La Soap Opera Sequence è una serie di 5-7 email che introduce l\'AC con drama, backstory e climax, portando il lettore verso la prima offerta in modo narrativo.'
    },
    // 7
    {
      q: 'Cosa rappresenta il "Front End" nella strategia di funnel?',
      opts: [
        'Il design della landing page',
        'L\'offerta più costosa del catalogo',
        'L\'esca (gratuita o a basso costo) che attira il traffico nel funnel',
        'La pagina di conferma post-acquisto'
      ],
      a: 2,
      exp: 'Il Front End è il bait: serve ad attrarre il cliente ideale. Non è un centro di profitto — è un investimento in acquisizione clienti.'
    },
    // 8
    {
      q: 'Cosa intende Brunson con "Dream 100"?',
      opts: [
        'Avere 100 clienti che pagano €1.000+',
        'I 100 influencer/canali dove si raduna già il tuo pubblico ideale',
        'Creare 100 varianti di annunci',
        'Scrivere 100 email alla settimana'
      ],
      a: 1,
      exp: 'Il Dream 100 è la lista dei business, influencer e canali che già servono il tuo pubblico ideale. Ci integri collaborando o comprando accesso al loro traffico.'
    },
    // 9
    {
      q: 'In quale tipo di funnel l\'utente paga solo "se vuole" alla fine?',
      opts: [
        'Product Launch Funnel',
        'Invisible Funnel',
        'High-Ticket Application Funnel',
        'Book Funnel'
      ],
      a: 1,
      exp: 'L\'Invisible Funnel è il "paga-se-vuoi": l\'utente accede a contenuto premium senza impegno. Paga solo se il contenuto vale. Crea enorme fiducia.'
    },
    // 10
    {
      q: 'Qual è lo scopo di una OTO (One Time Offer)?',
      opts: [
        'Offrire uno sconto permanente sul prodotto principale',
        'Presentare un\'offerta speciale disponibile solo subito dopo l\'acquisto iniziale',
        'Creare una lista di attesa per il lancio',
        'Recuperare i clienti che hanno abbandonato il carrello'
      ],
      a: 1,
      exp: 'La OTO sfrutta lo stato di massima disponibilità psicologica: il cliente ha appena comprato, la barriera mentale all\'acquisto è abbattuta. È il momento ideale per un upsell.'
    },
    // 11
    {
      q: 'Cosa si intende per "Continuity Program" nella Value Ladder?',
      opts: [
        'Un corso che continua ad aggiornarsi automaticamente',
        'Un abbonamento ricorrente che genera revenue stabile ogni mese',
        'Un funnel che si ottimizza da solo nel tempo',
        'Una sequenza email che dura all\'infinito'
      ],
      a: 1,
      exp: 'Il Continuity è la categoria più preziosa: membership, abbonamenti software (SaaS), coaching mensile. Costruisce revenue prevedibile — il "sogno" di ogni imprenditore.'
    },
    // 12
    {
      q: 'Come funziona il "Book Funnel" secondo DotCom Secrets?',
      opts: [
        'Regali un ebook gratuito per raccogliere email',
        'Vendi un libro fisico a prezzo simbolico (€0 + spedizione) per acquisire clienti reali',
        'Scrivi un libro per costruire autorità senza monetizzazione diretta',
        'Distribuisci un PDF per aumentare il traffico organico'
      ],
      a: 1,
      exp: 'Il Book Funnel usa il libro come veicolo di acquisizione: "€0 + spedizione" copre i costi mentre converte sconosciuti in clienti. Il profitto arriva dagli upsell post-acquisto.'
    },
    // 13
    {
      q: 'Qual è il principio dello "Split Test" (A/B Test) nei funnel?',
      opts: [
        'Dividere il budget ads tra due piattaforme diverse',
        'Testare due versioni di una pagina con variabili diverse per capire quale converte meglio',
        'Segmentare la lista email in due gruppi demografici',
        'Lanciare due prodotti diversi contemporaneamente'
      ],
      a: 1,
      exp: 'Lo split test è la base dell\'ottimizzazione scientifica: cambi UN elemento alla volta (headline, CTA, immagine) e misuri quale versione converte meglio. Senza dati si lavora a intuito.'
    },
    // 14
    {
      q: 'In un funnel, cosa si intende per "Upsell"?',
      opts: [
        'Un rimborso automatico dopo 30 giorni',
        'Un\'offerta aggiuntiva di valore maggiore proposta subito dopo un acquisto',
        'Il prezzo più alto della Value Ladder presentato al primo contatto',
        'Una tecnica per aumentare il traffico organico'
      ],
      a: 1,
      exp: 'L\'Upsell è proposto immediatamente dopo il "sì" iniziale, quando il cliente è ancora in modalità acquisto. Aumenta il valore medio dell\'ordine senza costi aggiuntivi di acquisizione.'
    },
    // 15
    {
      q: 'Cosa distingue una Landing Page da un sito web tradizionale?',
      opts: [
        'La landing page ha più pagine e sezioni',
        'La landing page ha UN solo obiettivo e UN solo CTA, senza link di uscita',
        'La landing page è ottimizzata per la SEO',
        'La landing page ha sempre un video in autoplay'
      ],
      a: 1,
      exp: 'Una landing page rimuove TUTTE le distrazioni. Un sito web dà all\'utente 10 cose su cui cliccare; la landing page ne dà una sola. Più opzioni = meno conversioni (paradox of choice).'
    },
    // 16
    {
      q: 'Cosa si intende per "Downsell" nel funnel?',
      opts: [
        'Una versione ridotta dell\'offerta proposta a chi rifiuta l\'upsell',
        'Un prezzo scontato del prodotto principale presentato in homepage',
        'Un email di recupero per chi ha abbandonato il carrello',
        'Una promo stagionale per aumentare le vendite'
      ],
      a: 0,
      exp: 'Il Downsell è la rete di sicurezza: se il prospect rifiuta l\'upsell, gli si propone una versione ridotta dello stesso valore a prezzo inferiore. Si cattura comunque parte del valore invece di perdere tutto.'
    },
    // 17
    {
      q: 'Qual è lo scopo principale della "Thank You Page" in un funnel?',
      opts: [
        'Ringraziare il cliente e chiudere la transazione',
        'Presentare la prossima offerta (OTO/upsell) sfruttando il momento post-acquisto',
        'Raccogliere una recensione immediata',
        'Inviare automaticamente l\'email di conferma'
      ],
      a: 1,
      exp: 'La Thank You Page non è la fine del funnel — è l\'inizio del prossimo. Chi ha appena comprato è nel massimo stato di apertura psicologica. È il momento ideale per presentare l\'offerta successiva della Value Ladder.'
    },
    // 18
    {
      q: 'Cosa significa "Hook" nello script Star/Story/Solution di DotCom Secrets?',
      opts: [
        'Un elemento visivo sulla landing page',
        'L\'apertura che cattura l\'attenzione e crea una promessa irresistibile',
        'Un link di affiliazione nascosto nel contenuto',
        'Il prezzo di lancio speciale con scadenza'
      ],
      a: 1,
      exp: 'Il Hook è la promessa che risponde alla domanda del prospect: "cosa c\'è per me?". Deve essere abbastanza provocatorio da fermare tutto e spingere a continuare a leggere/guardare.'
    },
    // 19
    {
      q: 'Perché il "Product Launch Funnel" dura più giorni?',
      opts: [
        'Per ragioni tecniche di elaborazione dei pagamenti',
        'Per costruire anticipazione, educare il prospect e creare un evento emotivo attorno al lancio',
        'Per rispettare le normative sulle vendite online',
        'Per dare tempo alla SEO di posizionare le pagine'
      ],
      a: 1,
      exp: 'La sequenza di 5-7 giorni serve a costruire anticipazione (scarcity + excitement), educare con video di valore, creare una community di attesa, e trasformare il lancio in un evento invece che una semplice vendita.'
    }
  ],

  // ── EXPERT SECRETS – 20 domande ──
  expert: [
    // 0
    {
      q: 'Perché una "New Opportunity" vende meglio di un "Improvement Offer"?',
      opts: [
        'Perché è più economica da produrre',
        'Perché elimina il bagaglio emotivo dei fallimenti passati del prospect',
        'Perché richiede meno copywriting',
        'Perché attira traffico organico automaticamente'
      ],
      a: 1,
      exp: 'L\'Improvement Offer ricorda i fallimenti passati (vergogna). La New Opportunity dice: "questo è completamente nuovo, non hai mai fallito qui". Elimina le difese psicologiche prima ancora di iniziare.'
    },
    // 1
    {
      q: 'Quali sono le 3 false credenze da smontare in ogni presentazione?',
      opts: [
        'Prezzo, Qualità, Velocità',
        'Il Veicolo, Le Credenze Interne, Le Credenze Esterne',
        'Brand awareness, Social proof, Urgenza',
        'Feature, Benefit, Trasformazione'
      ],
      a: 1,
      exp: '1) Veicolo: "questo metodo non funziona". 2) Interna: "io non ce la farò". 3) Esterna: "le mie circostanze mi bloccano". Ogni presentazione deve affrontarle tutte e 3, in ordine.'
    },
    // 2
    {
      q: 'Qual è lo scopo dell\'"Epiphany Bridge Story"?',
      opts: [
        'Aumentare il prezzo percepito del prodotto',
        'Portare il prospect nello stesso stato emotivo dell\'AHA moment dell\'autore',
        'Creare urgenza artificiale per chiudere la vendita',
        'Spiegare le funzionalità tecniche del prodotto'
      ],
      a: 1,
      exp: 'L\'Epiphany Bridge bypassa il cervello logico e parla alle emozioni. Chi rivive lo stesso AHA moment crede nella soluzione senza bisogno di convincimento razionale.'
    },
    // 3
    {
      q: 'Qual è il "Big Domino" nella struttura del Perfect Webinar?',
      opts: [
        'La prima email della sequenza post-webinar',
        'L\'unica credenza che, se demolita, fa cadere tutte le altre resistenze',
        'Il bonus più grosso dello Stack',
        'Il prezzo più alto che puoi giustificare'
      ],
      a: 1,
      exp: 'Il Big Domino è la credenza centrale: se riesci a far credere che la tua New Opportunity è valida e accessibile per il prospect, tutte le altre obiezioni cadono da sole come un domino.'
    },
    // 4
    {
      q: 'In che ordine compaiono i 4 atti del Perfect Webinar?',
      opts: [
        'Stack → 3 Segreti → Close → Intro',
        'Intro → 3 Segreti → Stack → Close',
        'Intro → Close → Stack → 3 Segreti',
        '3 Segreti → Intro → Close → Stack'
      ],
      a: 1,
      exp: 'Intro (hook + credibilità) → 3 Segreti/Credenze con Epiphany Bridge per ognuna → Stack (valore accumulato) → Close (prezzo, urgenza, garanzia, Q&A).'
    },
    // 5
    {
      q: 'Perché lo "Stack" funziona meglio di "dire solo il prezzo"?',
      opts: [
        'Perché confonde il prospect e lo porta a comprare impulsivamente',
        'Perché il cervello confronta il prezzo col valore totale accumulato, non con zero',
        'Perché aggiunge scarcity artificiale',
        'Perché riduce il numero di rimborsi'
      ],
      a: 1,
      exp: 'Se il valore percepito è €1.488 e il prezzo è €997, il cervello vede un risparmio di €491 (affare). Se dici solo "€997", il confronto è con €0 e l\'acquisto sembra un costo.'
    },
    // 6
    {
      q: 'I 3 elementi di un "Movimento di Massa" sono:',
      opts: [
        'Prodotto, Prezzo, Promozione',
        'L\'Attractive Character (Leader), La Causa Futura, La Nuova Opportunità',
        'Community, Content, Commerce',
        'Brand, Audience, Monetization'
      ],
      a: 1,
      exp: 'Ogni grande movimento ha: 1) Un leader carismatico (AC), 2) Una causa futura ispiratrice, 3) Una nuova opportunità che bypassa i fallimenti passati dei follower.'
    },
    // 7
    {
      q: 'Cosa significa "polarità" nell\'Attractive Character?',
      opts: [
        'Usare colori opposti nel design del brand',
        'Prendere posizioni nette — chi non ti segue non è il tuo cliente',
        'Alternare contenuto educativo e contenuto di vendita',
        'Avere sia personal brand che brand aziendale'
      ],
      a: 1,
      exp: 'La polarità crea fan veri (e qualche hater). Chi cerca di piacere a tutti non piace a nessuno. Posizioni forti attraggono le persone giuste e respingono quelle sbagliate — è una feature.'
    },
    // 8
    {
      q: 'Come si chiama la sequenza di storie usata per rompere le 3 false credenze?',
      opts: [
        'Soap Opera Sequence',
        'Star/Story/Solution Script',
        'Epiphany Bridge Stories (una per ogni credenza)',
        'Hook/Story/Offer Framework'
      ],
      a: 2,
      exp: 'Per ognuna delle 3 false credenze si usa un\'Epiphany Bridge Story specifica: una storia che porta il prospect a vivere l\'AHA moment che demolisce quella credenza in modo emotivo.'
    },
    // 9
    {
      q: 'Qual è la "Causa Futura" in un movimento di massa?',
      opts: [
        'Il goal di fatturato del prossimo anno',
        'Una visione di un futuro migliore verso cui il movimento sta marciando',
        'Il motivo per cui il prodotto sarà disponibile solo per un periodo',
        'Il prezzo futuro dopo il periodo promozionale'
      ],
      a: 1,
      exp: 'La Causa Futura non è un numero — è una visione ispirante. "Un mondo dove ogni imprenditore ha libertà economica" è una causa. Dà al movimento uno scopo che va oltre il singolo prodotto.'
    },
    // 10
    {
      q: 'Qual è il ruolo del "Kicker" (introduzione narrativa) in una presentazione Expert Secrets?',
      opts: [
        'Rivelare il prezzo prima della fine per filtrare i non seriosi',
        'Aprire con una storia provocatoria che cattura attenzione e promette trasformazione',
        'Presentare le testimonianze dei clienti all\'inizio',
        'Elencare le funzionalità del prodotto nei primi 5 minuti'
      ],
      a: 1,
      exp: 'Il Kicker è il "gancio" di apertura: una storia o affermazione che ferma l\'attenzione, crea curiosità e promette che il resto del webinar/presentazione cambierà qualcosa.'
    },
    // 11
    {
      q: 'Perché Brunson consiglia di NON posizionarsi come il "migliore" del proprio settore?',
      opts: [
        'Perché essere il migliore crea aspettative troppo alte',
        'Perché basta essere UN PASSO AVANTI al proprio pubblico — la distanza crea autorità senza intimidire',
        'Perché il posizionamento "migliore" viola le norme pubblicitarie',
        'Perché è impossibile dimostrarlo con dati oggettivi'
      ],
      a: 1,
      exp: 'Se sei troppo lontano, le persone non si identificano con te ("lui è un genio, io non ce la farò mai"). Un passo avanti crea autorità e relatable-ness: "anche io posso farcela, lui era come me".'
    },
    // 12
    {
      q: 'Cosa si intende per "Teaching to Sell" in Expert Secrets?',
      opts: [
        'Insegnare ai tuoi studenti come fare vendite telefoniche',
        'Usare il contenuto educativo come veicolo per spostare le credenze verso la tua soluzione',
        'Creare un corso di vendita come prodotto principale',
        'Formare un team di venditori interni'
      ],
      a: 1,
      exp: '"Teaching to Sell" significa che stai insegnando contenuto reale E simultaneamente costruendo le credenze necessarie per il tuo prodotto. Non è manipolazione — è educazione con un framework strategico.'
    },
    // 13
    {
      q: 'Come si struttura la "Character Flaw" nell\'Attractive Character?',
      opts: [
        'Inventare imperfezioni per sembrare più umano',
        'Condividere autenticamente un difetto reale che ti rende relatable e abbassa le difese del prospect',
        'Confessare errori di business per ridurre le aspettative dei clienti',
        'Criticare i competitor per far percepire la tua superiorità'
      ],
      a: 1,
      exp: 'La Character Flaw è reale, non costruita. Condividere una tua vera debolezza crea fiducia profonda: "se è disposto a essere vulnerabile, non ha nulla da nascondere". L\'autenticità vende.'
    },
    // 14
    {
      q: 'In Expert Secrets, cosa si intende per "Future-Based Pacing"?',
      opts: [
        'Pianificare il calendario editoriale per i prossimi 12 mesi',
        'Descrivere la vita futura del prospect DOPO aver usato la tua soluzione, in modo vivido ed emotivo',
        'Programmare le future sessioni di coaching con i clienti',
        'Stabilire obiettivi misurabili per il lancio del prossimo prodotto'
      ],
      a: 1,
      exp: 'Il Future Pacing è la tecnica di far "vivere" al prospect il risultato prima di acquistare. "Immagina tra 90 giorni..." attiva le stesse aree cerebrali della memoria. Il cervello vuole raggiungere quello stato.'
    },
    // 15
    {
      q: 'Qual è la differenza tra "Leader" e "Guru" come tipo di Attractive Character?',
      opts: [
        'Il Leader vende corsi, il Guru fa consulenza',
        'Il Leader sta ancora vivendo il viaggio; il Guru è già arrivato e insegna dall\'alto',
        'Il Leader usa i social media, il Guru preferisce il podcast',
        'Non c\'è differenza, sono sinonimi in Expert Secrets'
      ],
      a: 1,
      exp: 'Il Leader dice "vieni con me, ci sto andando io stesso". Il Guru dice "io ho già raggiunto, vi mostro come". Il Leader è più relatable; il Guru ha più autorità. Brunson consiglia il Leader per la maggior parte dei mercati.'
    },
    // 16
    {
      q: 'Cosa si intende per "Offer Stack" in Expert Secrets?',
      opts: [
        'Una serie di prodotti venduti in bundle a prezzo ribassato',
        'La costruzione visiva del valore totale dell\'offerta pezzo per pezzo, prima di rivelare il prezzo',
        'Una tecnica per impilare più upsell nella stessa pagina di checkout',
        'L\'elenco di bonus aggiuntivi non annunciati prima del lancio'
      ],
      a: 1,
      exp: 'Lo Stack non è una lista di bonus — è una costruzione psicologica progressiva. Ogni elemento viene presentato con il suo valore separato, così il cervello accumula il totale percepito prima di sentire il prezzo finale.'
    },
    // 17
    {
      q: 'Perché Brunson insiste sul concetto di "One-to-Many Selling"?',
      opts: [
        'Perché le vendite uno-a-uno sono illegali in alcuni paesi',
        'Perché un webinar/presentazione di gruppo scala infinitamente: stessa energia per 10 o 10.000 persone',
        'Perché i clienti di gruppo pagano di più rispetto ai clienti individuali',
        'Perché riduce i costi di produzione del materiale didattico'
      ],
      a: 1,
      exp: 'La forza del "one-to-many" è la scalabilità: devi fare lo stesso lavoro (webinar, presentation) indipendentemente da quante persone lo guardano. È il modo per moltiplicare il fatturato senza moltiplicare le ore lavorate.'
    },
    // 18
    {
      q: 'In Expert Secrets, cosa si intende per "Tribe"?',
      opts: [
        'Il team interno dell\'azienda',
        'Un gruppo di persone unite da identità condivisa, causa comune e leader riconosciuto',
        'I tuoi 100 migliori clienti per fatturato',
        'La lista email segmentata per interesse specifico'
      ],
      a: 1,
      exp: 'La Tribe non è una lista clienti — è una comunità con identità propria. I membri si definiscono per appartenenza ("sono un Funnel Hacker"). Questa identità condivisa crea lealtà che nessun prodotto isolato può generare.'
    },
    // 19
    {
      q: 'Qual è il ruolo del "Q&A Close" nella fase finale del Perfect Webinar?',
      opts: [
        'Rispondere alle domande tecniche sul prodotto prima della vendita',
        'Usare le domande del pubblico per rinforzare le credenze, gestire le obiezioni e creare urgenza prima della scadenza',
        'Raccogliere feedback per migliorare il prodotto',
        'Stare in diretta il più a lungo possibile per aumentare l\'engagement'
      ],
      a: 1,
      exp: 'Il Q&A Close non è solo rispondere a domande — è una fase attiva di vendita. Ogni domanda è un\'obiezione mascherata. Risponderla in modo strategico avvicina all\'acquisto tutti gli altri che avevano la stessa resistenza.'
    }
  ],

  // ── TRAFFIC SECRETS – 20 domande ──
  traffic: [
    // 0
    {
      q: 'Qual è il principio fondamentale del "Dream 100"?',
      opts: [
        'Creare 100 contenuti diversi in un mese',
        'Trovare i 100 canali dove si raduna già il tuo pubblico e lavorare per accedervi',
        'Lanciare 100 campagne ads su piattaforme diverse',
        'Costruire una lista di 100 affiliate'
      ],
      a: 1,
      exp: 'Il Dream 100 è la strategia cardine: invece di costruire pubblico da zero, identifichi dove il tuo cliente ideale SI TROVA GIÀ e lavori per accedere a quell\'audience.'
    },
    // 1
    {
      q: 'Nel framework Hook-Story-Offer, a cosa serve il "Hook"?',
      opts: [
        'Chiudere la vendita con urgenza',
        'Fermare lo scroll e catturare l\'attenzione nei primi 2-3 secondi',
        'Spiegare i benefici del prodotto',
        'Raccogliere l\'email del prospect'
      ],
      a: 1,
      exp: 'Il Hook ha UN solo scopo: interrompere il pattern e catturare l\'attenzione. In un feed infinito hai 2-3 secondi. Solo dopo puoi raccontare la storia e fare l\'offerta.'
    },
    // 2
    {
      q: 'Quali sono i 3 tipi di traffico per "riempire il funnel"?',
      opts: [
        'Freddo, Tiepido, Caldo',
        'Organico, A Pagamento, In Partnership',
        'SEO, Social, Email',
        'Facebook, Google, Instagram'
      ],
      a: 1,
      exp: 'Organico (contenuto, SEO — asset duraturo), A Pagamento (ads — immediato), In Partnership (JV, affiliate — sfrutta audience altrui). La strategia vincente combina tutti e 3.'
    },
    // 3
    {
      q: 'Perché la lista email è il tipo di traffico più prezioso?',
      opts: [
        'Perché ha i tassi di conversione più bassi',
        'Perché è l\'unico asset che possiedi veramente — nessuna piattaforma te lo può togliere',
        'Perché è il più economico da gestire',
        'Perché le email hanno il CTR più alto dei social'
      ],
      a: 1,
      exp: 'Social, ads e SEO dipendono da piattaforme che possono cambiarti le regole. La tua lista email è tua per sempre. "Converti traffico affittato in traffico di tua proprietà."'
    },
    // 4
    {
      q: 'Cosa significa "Work Your Way In" nella strategia Dream 100?',
      opts: [
        'Lavorare di più per creare più contenuto',
        'Costruire relazioni organiche coi Dream 100 fino a ottenere collaborazioni gratuite',
        'Fare ore straordinarie per lanciare le ads',
        'Guadagnarsi il diritto di vendere prima di comprare traffico'
      ],
      a: 1,
      exp: '"Work Your Way In" = collaborazioni organiche: guest post, podcast appearances, JV. Si contrappone a "Buy Your Way In" (ads, sponsorship). Entrambi sono validi e complementari.'
    },
    // 5
    {
      q: 'Qual è lo scopo del "Funnel Hub" nella strategia di traffico?',
      opts: [
        'Una pagina dove elenchi tutti i tuoi prezzi',
        'Il sito centrale dove tutti i canali convergono, cattura email e porta ai funnel di vendita',
        'Il backend del tuo software di email marketing',
        'La pagina di upsell dopo il primo acquisto'
      ],
      a: 1,
      exp: 'Il Funnel Hub è l\'ecosistema centrale: ogni canale social punta lì → il Funnel Hub cattura le email → le email portano ai funnel di vendita. È la macchina di conversione del traffico affittato in posseduto.'
    },
    // 6
    {
      q: 'Su Instagram, quale formato è più efficace per raggiungere nuovi follower?',
      opts: [
        'Post statici nel feed',
        'Reels (video brevi distribuiti anche a chi non ti segue)',
        'Instagram Live',
        'Stories (visibili solo a chi ti segue già)'
      ],
      a: 1,
      exp: 'I Reels hanno reach organica ampia anche verso chi non ti segue. Le Stories servono per la relazione col pubblico warm. Il Reel è il "Hook" per scoprire nuovi follower nel feed di discovery.'
    },
    // 7
    {
      q: 'Come si applica il Dream 100 su YouTube?',
      opts: [
        'Creare 100 video in 100 giorni',
        'Fare ads sui video dei Dream 100 e proporre guest appearances nei loro canali',
        'Commentare 100 video al giorno',
        'Usare esattamente 100 keyword nel titolo di ogni video'
      ],
      a: 1,
      exp: 'Su YouTube: identifichi i canali del tuo niche → proponi guest appearance (Work Your Way In) → compri ads pre-roll sui loro video (Buy Your Way In) per raggiungere esattamente il loro pubblico.'
    },
    // 8
    {
      q: 'Cosa si intende per "traffico affittato" in Traffic Secrets?',
      opts: [
        'Il traffico SEO che si paga con il tempo investito',
        'Il traffico da piattaforme che controllano le regole e possono cambiarle in qualsiasi momento',
        'Il traffico comprato da broker di liste email',
        'Il traffico proveniente da siti di terze parti tramite banner'
      ],
      a: 1,
      exp: 'Traffico affittato = social media, ads, SEO. La piattaforma "affitta" l\'accesso al suo pubblico. Può cambiare l\'algoritmo, bannare l\'account, aumentare i costi in qualsiasi momento — l\'obiettivo è sempre convertirlo in lista email.'
    },
    // 9
    {
      q: 'Cosa sono i "Lookalike Audiences" e perché sono potenti nel Dream 100?',
      opts: [
        'Pubblici simili a quelli di aziende concorrenti',
        'Pubblici creati dall\'algoritmo di Facebook che assomigliano ai tuoi clienti migliori',
        'Persone che hanno visitato siti web simili al tuo',
        'Follower dei tuoi Dream 100 che hanno già commentato i tuoi contenuti'
      ],
      a: 1,
      exp: 'I Lookalike sono il "Buy Your Way In" perfetto: carichi i dati dei tuoi migliori clienti e Facebook trova milioni di persone con caratteristiche simili. Essenzialmente stai accedendo all\'audience dei tuoi Dream 100 tramite algoritmo.'
    },
    // 10
    {
      q: 'Perché Brunson dice "il tuo blog/podcast/YouTube è la tua piattaforma di media"?',
      opts: [
        'Perché genera traffico SEO automaticamente',
        'Perché crea un asset di contenuto di tua proprietà che non dipende da algoritmi altrui',
        'Perché permette di monetizzare direttamente con la pubblicità',
        'Perché aumenta la credibilità percepita dai motori di ricerca'
      ],
      a: 1,
      exp: 'Un blog/podcast/canale YouTube è traffico posseduto: tu controlli il contenuto, il formato, la distribuzione. Non sei alla mercé di un algoritmo che decide quanto reach darti ogni giorno.'
    },
    // 11
    {
      q: 'Cosa si intende per "Content Upgrade" come lead magnet?',
      opts: [
        'Aggiornare regolarmente il contenuto del blog per la SEO',
        'Un bonus speciale strettamente correlato al contenuto che l\'utente sta già leggendo',
        'Migliorare la qualità visiva dei post sui social',
        'Aggiungere video a post testuali per aumentare l\'engagement'
      ],
      a: 1,
      exp: 'Il Content Upgrade è hyper-specifico: se un articolo spiega "Come fare ads su Facebook", il Content Upgrade è "Il checklist delle 27 domande pre-campagna". Alta rilevanza = alta conversione.'
    },
    // 12
    {
      q: 'Come si struttura un "Podcast Interview Funnel" secondo Traffic Secrets?',
      opts: [
        'Crei un podcast e vendi gli spazi pubblicitari',
        'Vai come ospite su altri podcast del tuo Dream 100 per accedere al loro pubblico',
        'Intervisti esperti per costruire autorità nel tuo settore',
        'Pubblichi interviste solo sui canali a pagamento'
      ],
      a: 1,
      exp: 'Il Podcast Interview Funnel è Dream 100 applicato all\'audio: ogni apparizione come ospite ti espone al pubblico fedele di quell\'host. Un\'ora di conversazione autentica converte meglio di qualsiasi ad.'
    },
    // 13
    {
      q: 'Qual è il ruolo della "Soapbox Sequence" (sequenza di benvenuto) in Traffic Secrets?',
      opts: [
        'Fare upselling immediato ai nuovi iscritti prima che si dimentichino di te',
        'Trasformare un nuovo iscritto in un fan del brand attraverso storie e valore nell\'arco di 5-7 email',
        'Inviare newsletter giornaliere per aumentare l\'open rate',
        'Recuperare gli iscritti inattivi con offerte speciali'
      ],
      a: 1,
      exp: 'La sequenza di benvenuto è la prima impression nella casella email. Introduce l\'Attractive Character, racconta la storia, crea fiducia e porta il nuovo iscritto da "chi sei?" a "voglio sapere di più" prima di qualsiasi offerta.'
    },
    // 14
    {
      q: 'Cosa significa "Retargeting" nella gestione del traffico a pagamento?',
      opts: [
        'Ridirigere il traffico da una landing page a un\'altra dopo un A/B test',
        'Mostrare ads specifiche a persone che hanno già visitato il tuo sito o interagito con il tuo brand',
        'Ottimizzare le parole chiave di una campagna esistente',
        'Cambiare il target demografico di una campagna che non converte'
      ],
      a: 1,
      exp: 'Il retargeting è uno dei ROI più alti nel traffico a pagamento: parli a persone già "warm", che ti conoscono. Il tasso di conversione è 3-10x superiore rispetto al cold traffic.'
    },
    // 15
    {
      q: 'Cos\'è il "Pixel" di Facebook e perché è essenziale per il traffico a pagamento?',
      opts: [
        'Il formato immagine ottimale per le ads su Facebook',
        'Un codice di tracciamento che raccoglie dati sui visitatori del sito per ottimizzare le campagne',
        'Un tipo di ads visivo diverso dal video',
        'Lo strumento di analisi nativo di Facebook per misurare il reach organico'
      ],
      a: 1,
      exp: 'Il Pixel è il "cervello" delle tue campagne: traccia chi visita il sito, chi compra, chi abbandona il carrello. Questi dati permettono di creare Lookalike audiences, ottimizzare per conversioni e fare retargeting preciso.'
    },
    // 16
    {
      q: 'Perché Brunson consiglia di iniziare a "scavare il pozzo prima di avere sete"?',
      opts: [
        'Perché le campagne ads richiedono settimane per essere approvate',
        'Perché costruire relazioni con i Dream 100 richiede tempo — va fatto prima che tu abbia bisogno del loro pubblico',
        'Perché la SEO impiega mesi per portare risultati',
        'Perché i content calendar devono essere pianificati con anticipo'
      ],
      a: 1,
      exp: '"Scavare il pozzo prima di avere sete" = costruire relazioni PRIMA di lanciare. Se inizi a contattare i tuoi Dream 100 solo quando hai bisogno di traffico, sei in ritardo. Le relazioni si coltivano nel tempo.'
    },
    // 17
    {
      q: 'Quale delle seguenti è la corretta sequenza per "riempire il funnel" con una nuova audience?',
      opts: [
        'Fai ads → Ottimizza landing page → Costruisci lista email',
        'Identifica Dream 100 → Studia la loro audience → Crea hook specifico per quella audience → Porta traffico al funnel',
        'Crea contenuto → Ottimizza SEO → Aspetta traffico organico → Monetizza',
        'Compra lista email → Segmenta → Manda offerta diretta → Scala'
      ],
      a: 1,
      exp: 'La sequenza corretta di Brunson: comprendi dove vive il tuo pubblico (Dream 100) → studia cosa li appassiona → crea un hook su misura → porta quel traffico nel tuo funnel. Tutto inizia dall\'Avatar, non dal prodotto.'
    },
    // 18
    {
      q: 'Su Google/SEO, qual è la differenza tra "traffico informazionale" e "traffico transazionale"?',
      opts: [
        'Il primo arriva da ricerche su mobile, il secondo da desktop',
        'Il traffico informazionale cerca risposte (top del funnel); quello transazionale è pronto all\'acquisto (bottom del funnel)',
        'Il primo usa keyword corte, il secondo keyword lunghe',
        'Non c\'è differenza pratica nella strategia SEO'
      ],
      a: 1,
      exp: '"Come fare un funnel?" è informazionale → porta a contenuto educativo + lead magnet. "Acquista ClickFunnels" è transazionale → va diretto a landing page di vendita. Strategie diverse per intent diversi.'
    },
    // 19
    {
      q: 'Come si misura correttamente il ROI di una campagna di traffico secondo Traffic Secrets?',
      opts: [
        'Click totali divisi per il budget della campagna',
        'Valore Lifetime del cliente (LTV) confrontato col costo di acquisizione (CAC) sull\'intera Value Ladder',
        'Numero di follower guadagnati diviso il costo in ore di lavoro',
        'Tasso di apertura email moltiplicato per il numero di iscritti'
      ],
      a: 1,
      exp: 'Il vero ROI non è "ho speso €100 e ho fatto €150 subito". È il LTV del cliente sull\'intera Value Ladder. Se un cliente guadagnato con €10 di ads vale €2.000 nel tempo, il CAC di €10 è un affare eccezionale.'
    }
  ]
};

// ── Leaderboard simulata ──
const LEADERBOARD = [
  { rank: 1,  name: 'Alessandro M.',  xp: 4800, badge: '🏆', level: 'Maestro' },
  { rank: 2,  name: 'Giulia T.',      xp: 4350, badge: '🥈', level: 'Esperto' },
  { rank: 3,  name: 'Marco R.',       xp: 3900, badge: '🥉', level: 'Esperto' },
  { rank: 4,  name: 'Sara P.',        xp: 3200, badge: '',   level: 'Avanzato' },
  { rank: 5,  name: 'Luca B.',        xp: 2800, badge: '',   level: 'Avanzato' },
  { rank: 6,  name: 'Francesca C.',   xp: 2400, badge: '',   level: 'Intermedio' },
  { rank: 7,  name: 'Davide N.',      xp: 2100, badge: '',   level: 'Intermedio' },
  { rank: 8,  name: 'Elena V.',       xp: 1700, badge: '',   level: 'Base' },
  { rank: 9,  name: 'Roberto F.',     xp: 1400, badge: '',   level: 'Base' },
  { rank: 10, name: 'Chiara L.',      xp: 1100, badge: '',   level: 'Apprendista' },
];

// ── Strategy content ──
const STRATEGY_DATA = [
  {
    book: 'DotCom Secrets',
    color: '#fe582c',
    icon: 'filter_none',
    items: [
      { icon: 'science', title: 'La Formula Segreta', sub: '4 domande che definiscono il tuo business', body: '<p class="mb-3">Prima di costruire qualsiasi funnel rispondi a queste 4 domande:</p><ul class="space-y-2"><li>🎯 <strong>Chi</strong> è il tuo cliente ideale (Avatar)?</li><li>📍 <strong>Dove</strong> si raduna questo pubblico?</li><li>🪝 <strong>Quale esca</strong> userai per attirarlo?</li><li>🏁 <strong>Quale risultato</strong> vuoi dargli?</li></ul>' },
      { icon: 'stairs', title: 'La Value Ladder', sub: 'Guida il cliente verso offerte sempre più alte', body: '<div class="space-y-2"><div class="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-lg border-l-4 border-[#fe582c]/30"><span class="font-bold text-[#fe582c] w-20 text-xs shrink-0">€0 – €10</span><div><div class="font-bold text-xs">Lead Magnet / Frontend</div><div class="text-xs text-on-surface-variant">Attira prospect gratis o a costo simbolico</div></div></div><div class="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-lg border-l-4 border-[#fe582c]/50"><span class="font-bold text-[#fe582c] w-20 text-xs shrink-0">€7 – €97</span><div><div class="font-bold text-xs">Tripwire</div><div class="text-xs text-on-surface-variant">Converte prospect in clienti paganti</div></div></div><div class="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-lg border-l-4 border-[#fe582c]/70"><span class="font-bold text-[#fe582c] w-20 text-xs shrink-0">€97 – €997</span><div><div class="font-bold text-xs">Core Offer</div><div class="text-xs text-on-surface-variant">Il tuo prodotto/servizio principale</div></div></div><div class="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-lg border-l-4 border-[#fe582c]"><span class="font-bold text-[#fe582c] w-20 text-xs shrink-0">€1.000+</span><div><div class="font-bold text-xs">High-Ticket / Continuity</div><div class="text-xs text-on-surface-variant">Coaching, mastermind, abbonamento</div></div></div></div>' },
      { icon: 'filter_alt', title: 'I Tipi di Funnel', sub: 'Il funnel giusto per ogni obiettivo', body: '<ul class="space-y-2 text-sm"><li><strong class="text-primary">Lead Funnel</strong> — Email con lead magnet gratuito</li><li><strong class="text-primary">Tripwire Funnel</strong> — €7-€47 con upsell immediato</li><li><strong class="text-primary">Perfect Webinar</strong> — Live/registrato per €500-€2.000</li><li><strong class="text-primary">Book Funnel</strong> — Libro a prezzo simbolico + spedizione</li><li><strong class="text-primary">Product Launch</strong> — Video sequence su 5-7 giorni</li><li><strong class="text-primary">High-Ticket</strong> — Applicazione + call telefonica</li></ul>' },
      { icon: 'device_thermostat', title: 'Temperatura del Traffico', sub: 'Cold, Warm e Hot — strategie diverse', body: '<ul class="space-y-3 text-sm"><li><strong class="text-tertiary">Cold</strong> — Non ti conosce. Prima fiducia, poi offerta.</li><li><strong class="text-primary">Warm</strong> — Ti ha già visto. Usa webinar e case study.</li><li><strong class="text-[#22c55e]">Hot</strong> — Già tuo cliente. Vendili l\'offerta più alta.</li></ul>' },
      { icon: 'person_pin', title: 'L\'Attractive Character', sub: 'Il personaggio che costruisce fiducia', body: '<ul class="space-y-2 text-sm"><li>🎭 <strong>Backstory</strong> — La tua storia di trasformazione</li><li>📖 <strong>Parabole</strong> — Storie che insegnano principi chiave</li><li>💥 <strong>Imperfezioni</strong> — I difetti ti rendono umano</li><li>⚡ <strong>Polarità</strong> — Posizioni nette. Chi non ti segue non è il tuo cliente</li></ul>' },
      { icon: 'description', title: 'Scripts di Vendita', sub: 'Le parole esatte che convertono', body: '<ul class="space-y-2 text-sm"><li>🌟 <strong>Star/Story/Solution</strong> — Personaggio, lotta, risoluzione</li><li>🔥 <strong>OTO Script</strong> — Urgenza, valore, giustificazione del prezzo</li><li>🎤 <strong>Perfect Webinar Script</strong> — Intro → 3 Credenze → Stack → Close</li><li>🌉 <strong>Epiphany Bridge</strong> — L\'AHA moment che ha cambiato tutto</li></ul>' },
    ]
  },
  {
    book: 'Expert Secrets',
    color: '#91ccff',
    icon: 'military_tech',
    items: [
      { icon: 'groups', title: 'Creare un Movimento di Massa', sub: 'I 3 elementi per guidare una tribù', body: '<ul class="space-y-3 text-sm"><li>👑 <strong>Leader</strong> — Un passo avanti al tuo pubblico, non il migliore del mondo</li><li>🚩 <strong>Causa Futura</strong> — Una visione ispiratrice verso cui marciare</li><li>✨ <strong>Nuova Opportunità</strong> — Bypassa i fallimenti passati</li></ul>' },
      { icon: 'lightbulb', title: 'New Opportunity vs Improvement', sub: 'Perché rivoluzionare vende meglio', body: '<div class="grid grid-cols-2 gap-3"><div class="p-3 bg-surface-container-lowest rounded-lg border border-[#ffb4ab]/30"><div class="text-xs font-black text-[#ffb4ab] mb-2">❌ IMPROVEMENT</div><div class="text-xs text-on-surface-variant">Ricorda i fallimenti passati</div></div><div class="p-3 bg-surface-container-lowest rounded-lg border border-[#22c55e]/30"><div class="text-xs font-black text-[#22c55e] mb-2">✅ NEW OPPORTUNITY</div><div class="text-xs text-on-surface-variant">Nessun fallimento da ricordare</div></div></div>' },
      { icon: 'lock_open', title: 'Le 3 Credenze da Rompere', sub: 'Rimuovi le resistenze del prospect', body: '<ul class="space-y-3 text-sm"><li>🚗 <strong>Veicolo</strong> — "Questo metodo non funziona"</li><li>🧠 <strong>Interna</strong> — "Io non ce la farò mai"</li><li>🌍 <strong>Esterna</strong> — "Le mie circostanze mi bloccano"</li></ul>' },
      { icon: 'psychology', title: 'L\'Epiphany Bridge Story', sub: 'La storia che cambia le credenze', body: '<ol class="space-y-1.5 list-decimal list-inside text-sm"><li><strong>Background</strong> — Chi eri prima</li><li><strong>Desiderio</strong> — Cosa volevi ottenere</li><li><strong>Conflitto</strong> — Cosa ti ha fermato</li><li><strong>Epifania</strong> — Il momento AHA</li><li><strong>Trasformazione</strong> — Come è cambiata la tua vita</li><li><strong>Bridge</strong> — Come aiuti ora gli altri</li></ol>' },
      { icon: 'cast', title: 'Il Perfect Webinar', sub: 'La formula in 4 atti che vende', body: '<div class="space-y-2"><div class="p-2.5 bg-surface-container-lowest rounded-lg"><div class="text-[10px] font-black text-tertiary mb-0.5">ATTO 1 · 15 MIN</div><div class="text-sm font-bold">Introduzione</div></div><div class="p-2.5 bg-surface-container-lowest rounded-lg"><div class="text-[10px] font-black text-tertiary mb-0.5">ATTO 2 · 60 MIN</div><div class="text-sm font-bold">Le 3 Credenze</div></div><div class="p-2.5 bg-surface-container-lowest rounded-lg"><div class="text-[10px] font-black text-tertiary mb-0.5">ATTO 3 · 15 MIN</div><div class="text-sm font-bold">Lo Stack</div></div><div class="p-2.5 bg-surface-container-lowest rounded-lg"><div class="text-[10px] font-black text-tertiary mb-0.5">ATTO 4 · 30 MIN</div><div class="text-sm font-bold">Il Close</div></div></div>' },
      { icon: 'layers', title: 'Lo Stack', sub: 'Costruisci valore irresistibile', body: '<p class="mb-2 text-xs text-on-surface-variant">Invece di dire "€997", costruisci:</p><ul class="space-y-1 text-sm"><li>Modulo Core → <strong class="text-primary">€297</strong></li><li>Strategie Avanzate → <strong class="text-primary">€197</strong></li><li>Bonus Template → <strong class="text-primary">€97</strong></li><li>Coaching Session → <strong class="text-primary">€300</strong></li><li>Community → <strong class="text-primary">€197</strong></li></ul><div class="mt-3 p-3 bg-[#fe582c]/10 border border-[#fe582c]/30 rounded-lg text-sm font-black">Totale: €1.088 → Oggi <span class="text-[#fe582c]">€997</span></div>' },
    ]
  },
  {
    book: 'Traffic Secrets',
    color: '#22c55e',
    icon: 'trending_up',
    items: [
      { icon: 'emoji_events', title: 'Il Dream 100', sub: 'La strategia per traffico infinito', body: '<ol class="space-y-2 list-decimal list-inside text-sm"><li><strong>Identifica</strong> — 100 canali dove vive il tuo pubblico</li><li><strong>Studia</strong> — Segui, commenta, interagisci</li><li><strong>Work Your Way In</strong> — Guest post, podcast, JV organici</li><li><strong>Buy Your Way In</strong> — Ads, sponsorship, deal</li></ol>' },
      { icon: 'bolt', title: 'Hook · Story · Offer', sub: 'Il framework per ogni contenuto', body: '<div class="grid grid-cols-3 gap-2"><div class="p-2.5 bg-[#fe582c]/10 border border-[#fe582c]/20 rounded-lg text-center"><div class="font-black text-[#fe582c] text-xs">HOOK</div><div class="text-[10px] text-on-surface-variant mt-1">Ferma lo scroll.</div></div><div class="p-2.5 bg-tertiary/10 border border-tertiary/20 rounded-lg text-center"><div class="font-black text-tertiary text-xs">STORY</div><div class="text-[10px] text-on-surface-variant mt-1">Connessione emotiva.</div></div><div class="p-2.5 bg-[#22c55e]/10 border border-[#22c55e]/20 rounded-lg text-center"><div class="font-black text-[#22c55e] text-xs">OFFER</div><div class="text-[10px] text-on-surface-variant mt-1">CTA chiara.</div></div></div>' },
      { icon: 'water_full', title: 'Riempire il Funnel', sub: '3 canali da combinare', body: '<ul class="space-y-2 text-sm"><li>📝 <strong>Organico</strong> — SEO, blog, social. Lento ma duraturo.</li><li>💰 <strong>A Pagamento</strong> — Ads. Immediato, richiede budget.</li><li>🤝 <strong>Partnership</strong> — JV, affiliate. Sfrutta audience altrui.</li></ul><p class="mt-2 text-xs text-on-surface-variant">Obiettivo di tutti e 3: catturare l\'email.</p>' },
      { icon: 'share', title: 'Strategie per Piattaforma', sub: 'Il playbook per ogni canale', body: '<ul class="space-y-2 text-sm"><li>📸 <strong>Instagram</strong> — Reels per discovery, Stories per warm</li><li>📺 <strong>YouTube</strong> — Thumbnail+titolo = 80% del risultato</li><li>🎙️ <strong>Podcast</strong> — Guest su altri show del Dream 100</li><li>👥 <strong>Facebook</strong> — Groups + retargeting</li><li>🔍 <strong>Google/SEO</strong> — Keyword intent + backlink</li></ul>' },
      { icon: 'hub', title: 'Il Funnel Hub', sub: 'Il centro del tuo ecosistema', body: '<ul class="space-y-2 text-sm"><li>🏠 Home → Chi sei, la tua New Opportunity</li><li>📚 Blog/YouTube/Podcast → Traffico organico</li><li>📧 Optin Pages → Cattura email con lead magnet</li><li>🛒 Funnels → Vendita Value Ladder</li><li>👥 Community → Dove i clienti si incontrano</li></ul>' },
      { icon: 'verified', title: 'Possiedi il Traffico', sub: 'Converti affittato → posseduto', body: '<div class="space-y-2"><div class="p-2.5 bg-[#ffb4ab]/5 border border-[#ffb4ab]/20 rounded-lg"><div class="text-xs font-black text-[#ffb4ab] mb-1">AFFITTATO</div><div class="text-xs text-on-surface-variant">Social, ads — cambiano le regole quando vogliono</div></div><div class="p-2.5 bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-lg"><div class="text-xs font-black text-[#22c55e] mb-1">✅ POSSEDUTO</div><div class="text-xs text-on-surface-variant">Lista email. Nessuno te la toglie. È l\'obiettivo.</div></div></div>' },
    ]
  }
];
