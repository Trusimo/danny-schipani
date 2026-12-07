import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewEncapsulation,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

interface CaseStep {
  date: string;
  short: string;
  label: string;
  followers: number;
  display: string;
  shot: string;
}

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private fb = inject(FormBuilder);

  /** Email di contatto: da confermare prima della pubblicazione (come indicato nel PDF). */
  readonly email = 'schipanidanny@gmail.com';
  readonly year = new Date().getFullYear();

  /** Placeholder Picsum: sostituisci i path con le immagini reali. */
  readonly images = {
    hero: '../assets/images/danny_hero.png',
    about: '../assets/images/danny_ig.jpeg',
    almarea: [
      '../assets/images/rachele_1.PNG',
      '../assets/images/rachele_2.PNG',
      '../assets/images/rachele_3.PNG',
    ],
  };

  readonly navLinks = [
    { label: 'Chi Sono', href: '#chi-sono' },
    { label: 'Numeri', href: '#numeri' },
    { label: 'Servizi', href: '#servizi' },
    { label: 'Risultati', href: '#risultati' },
    { label: 'Metodo', href: '#metodo' },
    { label: 'Lavora con noi', href: '#lavora-con-noi' },
  ];

  readonly services = [
    {
      n: '01',
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
      title: 'Strategia Editoriale & Posizionamento',
      text: 'Partiamo dalle tue competenze e dalla tua personalità per costruire una strategia su misura, senza snaturare la tua identità.',
      items: [
        'Analisi del settore e degli obiettivi',
        'Studio del potenziale comunicativo del profilo',
        'Piano editoriale mensile',
      ],
    },
    {
      n: '02',
      icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
      title: 'Idee & Script Personalizzati',
      text: 'Non finirai mai le idee: ricerca, sviluppo dei contenuti e scrittura degli script fanno parte del nostro lavoro.',
      items: [
        'Nuova selezione di idee ogni due settimane circa',
        'Script con struttura narrativa e indicazioni visive',
        'Storytelling costruito sulla tua storia',
      ],
    },
    {
      n: '03',
      icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
      title: 'Videomaking, Montaggio & Creatività',
      text: 'Il team trasforma il materiale in contenuti pronti per i social, con cura dei dettagli e un tocco creativo riconoscibile.',
      items: [
        'Servizio di videomaking, se ti serve',
        'Montaggio creativo e post-produzione',
        'Indicazioni su inquadrature, luce e audio',
      ],
    },
    {
      n: '04',
      icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
      title: 'Pubblicazione, Analisi & Ottimizzazione',
      text: 'Pubblichiamo con costanza, monitoriamo i risultati e ogni mese facciamo il punto per migliorare la strategia.',
      items: [
        'Due o tre contenuti a settimana',
        'Resoconto mensile dei risultati',
        'Monitoraggio continuo per sfruttare i video virali',
      ],
    },
  ];

  readonly sectors = [
    'Moda, eleganza e consulenza d’immagine',
    'Musica e intrattenimento',
    'Gioielleria',
    'Artigianato e atelier',
    'Mobilità e benessere fisico',
  ];

  readonly methodSteps = [
    { n: '01', title: 'Studio del profilo', text: 'Analisi del settore, degli obiettivi e del potenziale comunicativo.' },
    { n: '02', title: 'Idee e script', text: 'Nuovi contenuti personalizzati ogni due settimane circa.' },
    { n: '03', title: 'Registrazione', text: 'Il professionista registra secondo le indicazioni e le scadenze.' },
    { n: '04', title: 'Montaggio e creatività', text: 'Il team trasforma il materiale in contenuti pronti per i social.' },
    { n: '05', title: 'Pubblicazione', text: 'Due o tre contenuti alla settimana secondo il calendario.' },
    { n: '06', title: 'Analisi e ottimizzazione', text: 'Monitoraggio continuo, resoconto mensile e nuovo piano editoriale.' },
  ];

  readonly complementary = [
    {
      title: 'Image consulting',
      text: 'Consulenza d’immagine personalizzata, valorizzazione dello stile e supporto nella scelta dell’abbigliamento, anche davanti alla telecamera.',
    },
    {
      title: 'Personal branding',
      text: 'Costruzione di un’identità visiva riconoscibile e coerente con la professione, il posizionamento e la comunicazione sui social.',
    },
    {
      title: 'Strategia di vendita e intelligenza artificiale',
      text: 'Come individuare e approcciare potenziali clienti, gestire conversazioni e richieste sui social, automatizzare alcune interazioni su Instagram con ManyChat e usare l’IA a supporto della strategia commerciale.',
    },
  ];

  readonly faqs: { q: string; a: string[] }[] = [
    {
      q: 'Quanto costa una collaborazione?',
      a: ['Ogni progetto ha esigenze e obiettivi differenti. Il costo viene definito dopo un primo confronto conoscitivo e una valutazione del profilo.'],
    },
    { q: 'Devo avere già tanti follower?', a: ['No. Valutiamo sia profili già avviati sia progetti che partono da zero.'] },
    { q: 'E se non so cosa raccontare?', a: ['La ricerca delle idee e la scrittura degli script fanno parte del nostro lavoro.'] },
    { q: 'Quanti video pubblicheremo?', a: ['Generalmente due o tre alla settimana, secondo la strategia concordata.'] },
    {
      q: 'Chi si occupa delle riprese dei video?',
      a: [
        'Dipende dalle esigenze del progetto. È possibile usufruire del nostro servizio di videomaking oppure occuparsi autonomamente delle registrazioni.',
        'Nel secondo caso, registrare i video sarà l’unica attività operativa legata alla produzione dei contenuti di cui dovrai occuparti. Noi penseremo alla ricerca delle idee, alla scrittura degli script, al montaggio e alla pianificazione editoriale.',
        'Non hai mai registrato un video? Nessun problema. Ti forniremo tutte le indicazioni necessarie su inquadrature, illuminazione, audio e modalità di registrazione, aiutandoti anche a sentirti più a tuo agio davanti alla telecamera.',
        'Non è necessario avere esperienza nella creazione di contenuti: ti accompagneremo anche in questa fase.',
      ],
    },
    { q: 'Serve attrezzatura professionale?', a: ['Non necessariamente: spesso bastano uno smartphone, buona illuminazione e audio pulito.'] },
    {
      q: 'Quanto tempo serve per ottenere risultati?',
      a: ['Non esiste una tempistica uguale per tutti. Consigliamo almeno tre mesi per sperimentare, analizzare e sviluppare la strategia.'],
    },
    {
      q: 'Garantite un numero minimo di follower?',
      a: ['No. Garantiamo impegno, organizzazione, supporto creativo e una strategia basata sull’analisi dei risultati.'],
    },
    { q: 'Accettate qualsiasi progetto?', a: ['No. Valutiamo ogni richiesta per capire se possiamo offrire un contributo concreto.'] },
    {
      q: 'La crescita mi porterà automaticamente nuovi clienti?',
      a: [
        'No. La visibilità può generare opportunità, ma non garantisce acquisizioni. Marco Iori offre un servizio aggiuntivo dedicato alle strategie di vendita, alla gestione dei contatti e alle automazioni.',
      ],
    },
  ];

  readonly roles = [
    { title: 'Videomaking', text: 'Riprese video e produzione di contenuti.' },
    { title: 'Video editing', text: 'Montaggio creativo e post-produzione.' },
    { title: 'Content creation', text: 'Ricerca di idee, sviluppo di format e scrittura di script.' },
    { title: 'Organizzazione', text: 'Gestione dei progetti editoriali.' },
  ];

  /* ---------- Case study Marco Iori ---------- */
  readonly caseSteps: CaseStep[] = [
    { date: '6 maggio', short: '6 MAG', label: 'L’inizio', followers: 247, display: '247', shot: '../assets/images/marco_1.PNG' },
    { date: '3 giugno', short: '3 GIU', label: '10K', followers: 10000, display: '10.000', shot: '../assets/images/marco-2.PNG' },
    { date: '30 giugno', short: '30 GIU', label: '20K', followers: 20000, display: '20.000', shot: '../assets/images/marco_3.PNG' },
    { date: '18 agosto', short: '18 AGO', label: '30K', followers: 30000, display: '30.000', shot: '../assets/images/marco_4.PNG' },
    { date: '27 agosto', short: '27 AGO', label: '40K', followers: 40000, display: '40.000', shot: '../assets/images/marco_5.PNG' },
    { date: '11 settembre', short: '11 SET', label: '50K', followers: 50000, display: '50.000', shot: '../assets/images/marco_6.PNG' },
    { date: '22 ottobre', short: '22 OTT', label: '60K', followers: 60000, display: '60.000', shot: '../assets/images/marco_7.PNG' },
  ];

  readonly selected = signal(0);
  readonly current = computed(() => this.caseSteps[this.selected()]);
  readonly netNew = computed(() => {
    const n = this.current().followers - this.caseSteps[0].followers;
    return n.toLocaleString('it-IT');
  });

  readonly chartPoints = this.caseSteps.map((s, i) => ({
    x: 15 + i * (270 / (this.caseSteps.length - 1)),
    y: 135 - (s.followers / 60000) * 119,
  }));
  private toPath(pts: { x: number; y: number }[]): string {
    return 'M ' + pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ');
  }
  readonly fullPath = this.toPath(this.chartPoints);
  readonly areaPath = `${this.fullPath} L 285 140 L 15 140 Z`;
  readonly progressPath = computed(() => this.toPath(this.chartPoints.slice(0, this.selected() + 1)));

  /* ---------- Hero: parallax 3D dello smartphone ---------- */
  readonly tilt = signal({ x: 0, y: 0 });
  private reduceMotion =
    typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  onHeroMove(e: MouseEvent): void {
    if (this.reduceMotion) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    this.tilt.set({ x: +(-py * 14).toFixed(2), y: +(px * 16).toFixed(2) });
  }
  onHeroLeave(): void {
    this.tilt.set({ x: 0, y: 0 });
  }

  /* ---------- UI state ---------- */
  readonly menuOpen = signal(false);
  readonly openFaq = signal<number | null>(null);
  readonly counter = signal(0);

  /** Conteggio animato (0 → target). */
  num(target: number): string {
    return Math.floor(target * this.counter()).toLocaleString('it-IT');
  }
  dec(target: number): string {
    return (target * this.counter()).toFixed(1).replace('.', ',');
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }
  closeMenu(): void {
    this.menuOpen.set(false);
  }
  toggleFaq(i: number): void {
    this.openFaq.update((v) => (v === i ? null : i));
  }
  selectStep(i: number): void {
    this.selected.set(i);
  }

  /* ---------- Form contatti ---------- */
  readonly contactForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    sector: ['', Validators.required],
    profile: [''],
    goals: ['', Validators.required],
    experience: ['', Validators.required],
  });
  readonly contactError = signal(false);
  readonly contactSent = signal(false);

  submitContact(): void {
    if (this.contactForm.invalid) {
      this.contactError.set(true);
      return;
    }
    this.contactError.set(false);
    const v = this.contactForm.getRawValue();
    const body = [
      `Nome e cognome: ${v.name}`,
      `Email: ${v.email}`,
      `Professione o settore: ${v.sector}`,
      `Profilo Instagram / TikTok: ${v.profile || '-'}`,
      `Esperienza nella creazione di contenuti: ${v.experience}`,
      '',
      'Obiettivi del progetto:',
      v.goals,
    ].join('\n');
    this.openMail(`Nuovo progetto da ${v.name}`, body);
    this.contactSent.set(true);
  }
  resetContact(): void {
    this.contactForm.reset();
    this.contactSent.set(false);
  }

  /* ---------- Form candidatura ---------- */
  readonly joinForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    area: ['', Validators.required],
    city: ['', Validators.required],
    portfolio: [''],
    cv: [''],
    message: ['', Validators.required],
  });
  readonly joinError = signal(false);
  readonly joinSent = signal(false);

  submitJoin(): void {
    if (this.joinForm.invalid) {
      this.joinError.set(true);
      return;
    }
    this.joinError.set(false);
    const v = this.joinForm.getRawValue();
    const body = [
      `Nome e cognome: ${v.name}`,
      `Email: ${v.email}`,
      `Area di competenza: ${v.area}`,
      `Città: ${v.city}`,
      `Portfolio / sito / profilo social: ${v.portfolio || '-'}`,
      `Link al CV: ${v.cv || '-'}`,
      '',
      'Presentazione e motivazione:',
      v.message,
    ].join('\n');
    this.openMail(`Candidatura spontanea: ${v.name}`, body);
    this.joinSent.set(true);
  }
  resetJoin(): void {
    this.joinForm.reset();
    this.joinSent.set(false);
  }

  /**
   * Apre il client di posta con il messaggio precompilato.
   * Quando avrai un backend (o un servizio tipo Formspree), sostituisci questo metodo con una chiamata HTTP.
   */
  private openMail(subject: string, body: string): void {
    window.location.href = `mailto:${this.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  /* ---------- Scroll reveal & contatori ---------- */
  private observers: IntersectionObserver[] = [];
  private countersStarted = false;

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.host.nativeElement.querySelectorAll('.reveal').forEach((el) => el.classList.add('active'));
      this.counter.set(1);
      return;
    }
    const root = this.host.nativeElement;

    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
      { threshold: 0.12 },
    );
    root.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));
    this.observers.push(reveal);

    const numeri = root.querySelector('#numeri');
    if (numeri) {
      const counters = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting) && !this.countersStarted) {
            this.countersStarted = true;
            this.runCounters();
          }
        },
        { threshold: 0.25 },
      );
      counters.observe(numeri);
      this.observers.push(counters);
    }
  }

  private runCounters(): void {
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min((t - t0) / 1600, 1);
      this.counter.set(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  ngOnDestroy(): void {
    this.observers.forEach((o) => o.disconnect());
  }
}