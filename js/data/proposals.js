// Generated from data/proposals.json. Run npm run templates:build; do not edit directly.

export const PROPOSALS = {
  vox2024: {
    id: 'vox2024',
    party: 'Vox',
    title: 'Proposición de Ley 122/000084',
    date: '2024-04-12',
    url: 'https://www.congreso.es/public_oficiales/L15/CONG/BOCG/B/BOCG-15-B-98-1.PDF',
    note: 'proposalVoxNote',
    changes: {
      incomeTax: {
        brackets: [
          {
            upTo: 12450,
            rate: 24.5,
          },
          {
            upTo: 20200,
            rate: 27,
          },
          {
            upTo: 35200,
            rate: 30,
          },
          {
            upTo: 60000,
            rate: 33.5,
          },
          {
            upTo: 70000,
            rate: 37.5,
          },
          {
            upTo: null,
            rate: 47.5,
          },
        ],
        personalAllowance: 22000,
        childRateReduction: 4,
        useSeparateWithholding: true,
        withholdingBrackets: [
          {
            upTo: 70000,
            rate: 15,
          },
          {
            upTo: null,
            rate: 25,
          },
        ],
        stateOnlyAllowances: true,
      },
    },
    status: 'partial',
    verifiedAt: '2026-10-09',
    sourceType: 'official',
    limitations: [
      'Article 101 replaces the employment withholding scale with 15/25 rates and no regional component, while regional quotas remain due; the estimate therefore shows an amount to pay in the annual return. Regulatory calculation details are an estimate. Child rate relief is applied to annual state tax, not inferred for withholding.',
      "Regional scales remain unchanged. The 22,000 € minimum is applied to the state quota only, as the bill states it modifies only the state tranche; the regional quota keeps today's minima (or the community's own). Read literally, art. 56.3 LIRPF would also extend it to the regional quota of communities without their own minima.",
      'Birth cheques and other measures outside income tax are not simulated.',
    ],
    history: [
      {
        date: '2026-10-09',
        description: 'Initial source-reviewed catalogue.',
      },
      {
        date: '2026-10-09',
        description:
          'Reviewed bill pages 5–7: separate article 101 withholding scale from article 63 annual state scale; mark regulatory and regional-minimum assumptions.',
      },
      {
        date: '2026-10-11',
        description:
          'Apply the 22,000 € minimum to the state quota only and flag the withholding shortfall against regional quotas.',
      },
    ],
  },
  sumar2023: {
    id: 'sumar2023',
    party: 'Sumar',
    title: 'Programa electoral «Un programa para ti»',
    date: '2023-07',
    url: 'https://movimientosumar.es/wp-content/uploads/2023/07/Un-Programa-para-ti.pdf',
    note: 'proposalSumarNote',
    changes: {
      incomeTax: {
        brackets: [
          {
            upTo: 12450,
            rate: 19,
          },
          {
            upTo: 20200,
            rate: 24,
          },
          {
            upTo: 35200,
            rate: 30,
          },
          {
            upTo: 60000,
            rate: 37,
          },
          {
            upTo: 300000,
            rate: 45,
          },
          {
            upTo: null,
            rate: 52,
          },
        ],
        useSeparateWithholding: true,
        withholdingBrackets: [
          {
            upTo: 12450,
            rate: 19,
          },
          {
            upTo: 20200,
            rate: 24,
          },
          {
            upTo: 35200,
            rate: 30,
          },
          {
            upTo: 60000,
            rate: 37,
          },
          {
            upTo: 300000,
            rate: 45,
          },
          {
            upTo: null,
            rate: 47,
          },
        ],
      },
    },
    status: 'partial',
    verifiedAt: '2026-10-09',
    sourceType: 'official',
    limitations: [
      'Intermediate rates between 120000 and 300000 are not specified; unchanged baseline rates are assumed.',
      'Annual top-rate scenario only: the programme does not specify a replacement payroll withholding procedure, so current withholding is retained.',
    ],
    history: [
      {
        date: '2026-10-09',
        description: 'Initial source-reviewed catalogue.',
      },
      {
        date: '2026-10-09',
        description:
          'Separate annual top-rate proposal from unchanged payroll withholding; no replacement withholding procedure inferred.',
      },
    ],
  },
  podemos2019: {
    id: 'podemos2019',
    party: 'Podemos',
    title: 'Programa electoral 2019 · escenario parcial del primer tramo',
    date: '2019-10',
    url: 'https://podemos.info/wp-content/uploads/2019/10/Podemos_programa_generales_10N.pdf',
    note: 'proposalPodemos2019Note',
    changes: {
      incomeTax: {
        brackets: [
          {
            upTo: 12450,
            rate: 18,
          },
          {
            upTo: 20200,
            rate: 24,
          },
          {
            upTo: 35200,
            rate: 30,
          },
          {
            upTo: 60000,
            rate: 37,
          },
          {
            upTo: 300000,
            rate: 45,
          },
          {
            upTo: null,
            rate: 47,
          },
        ],
        useSeparateWithholding: true,
        withholdingBrackets: [
          {
            upTo: 12450,
            rate: 19,
          },
          {
            upTo: 20200,
            rate: 24,
          },
          {
            upTo: 35200,
            rate: 30,
          },
          {
            upTo: 60000,
            rate: 37,
          },
          {
            upTo: 300000,
            rate: 45,
          },
          {
            upTo: null,
            rate: 47,
          },
        ],
      },
    },
    status: 'partial',
    verifiedAt: '2026-10-10',
    sourceType: 'official',
    limitations: [
      'Historical 2019 programme, measure 263, printed pages 109–110. Date records the month of the official hosted copy; an exact original publication day is not established.',
      'Only the 18% first non-exempt band is modelled. The current first-band threshold and all remaining bands and minima are retained as explicit assumptions; proposed high-income, capital-income and deduction changes are not modelled.',
      'The programme does not split state/regional rates: this hypothetical annual component reduces the common-regime reference first rate by one point, retaining the selected regional rules. It is not a complete proposal or a foral reform.',
      'No replacement payroll withholding procedure is specified; current withholding is retained.',
    ],
    history: [
      {
        date: '2026-10-10',
        description:
          'Review official 2019 programme measure 263; model only first-band annual reduction, retain current withholding and explicitly exclude unspecified components.',
      },
    ],
  },
  podemos2026: {
    id: 'podemos2026',
    party: 'Podemos',
    title: '29N 2026 · Paz, casa y trabajo · medida 48, p. 21',
    date: '2026-11',
    url: 'https://podemos.info/wp-content/uploads/2026/11/29N-programa-Podemos.-Paz-casa-y-trabajo.pdf#page=21',
    note: 'proposalPodemos2026Note',
    status: 'partial',
    verifiedAt: '2026-12-08',
    sourceType: 'official',
    limitations: [
      'Annual state scale component only. Current thresholds up to 60,000, intermediate rates, personal/family minima, reductions, pension deductions and regional rules are explicit retained assumptions. Current payroll withholding is unchanged, including below SMI; the proposed SMI reform is not implemented.',
      'Measure 48 literally ends the 23% band at 99,000 and starts 24% at 100,000. No rate is inferred for (99,000, 100,000). Annual estimates above 99,000 are unavailable, including higher bases that cross this gap. Bounded scenarios are omitted from salary-range charts.',
      'Published state rates: 9% first band; 23% from 60,000 to 99,000; 24% from 100,000 to 199,999; 25.5% from 200,000 to 299,999; 27% from 300,000 to 499,999; 28.5% from 500,000. Upper-bound continuity and cent handling are unspecified; these upper bands are documented, not executable.',
      'Capital-income convergence, removal of pension deductions and other programme measures are excluded. Common regime only; not enacted law.',
    ],
    history: [
      {
        date: '2026-12-08',
        description:
          'Review official 29N 2026 sources; keep historical entries and distinguish programme text from campaign assumptions. Publication month only; election date is not a publication date.',
      },
    ],
    changes: {
      incomeTax: {
        annualScaleMaxBase: 99000,
        brackets: [
          {
            upTo: 12450,
            rate: 18.5,
          },
          {
            upTo: 20200,
            rate: 24,
          },
          {
            upTo: 35200,
            rate: 30,
          },
          {
            upTo: 60000,
            rate: 37,
          },
          {
            upTo: 99000,
            rate: 45.5,
          },
        ],
        useSeparateWithholding: true,
        withholdingBrackets: [
          {
            upTo: 12450,
            rate: 19,
          },
          {
            upTo: 20200,
            rate: 24,
          },
          {
            upTo: 35200,
            rate: 30,
          },
          {
            upTo: 60000,
            rate: 37,
          },
          {
            upTo: 300000,
            rate: 45,
          },
          {
            upTo: null,
            rate: 47,
          },
        ],
      },
    },
  },
};

export const UNMODELLED_PROPOSALS = [
  {
    id: 'psoe2023',
    party: 'PSOE',
    title: 'Programa electoral 2023',
    url: 'https://www.psoe.es/media-content/2023/07/PROGRAMA_ELECTORAL-GENERALES-2023.pdf',
    note: 'proposalPsoeNote',
    date: '2023-07-07',
    status: 'unmodelled',
    verifiedAt: '2026-10-09',
    sourceType: 'official',
    limitations: ['Not enough supported parameters or eligibility inputs to calculate this proposal.'],
    history: [
      {
        date: '2026-10-09',
        description: 'Initial catalogue; secondary documents require primary-source replacement.',
      },
      {
        date: '2026-10-09',
        description: 'Replace inaccessible secondary copy with official party programme.',
      },
    ],
  },
  {
    id: 'pp2024',
    party: 'PP',
    title: 'Bonificaciones para jóvenes en los primeros cuatro años de vida laboral',
    url: 'https://www.pp.es/actualidad/articulos/pp-proponebonificaciones-fiscales-jovenes-primeros-cuatro-anos-su-vida-laboral/',
    note: 'proposalPpNote',
    date: '2024-05-28',
    status: 'unmodelled',
    verifiedAt: '2026-10-09',
    sourceType: 'official',
    limitations: ['Not enough supported parameters or eligibility inputs to calculate this proposal.'],
    history: [
      {
        date: '2026-10-09',
        description: 'Initial catalogue; secondary documents require primary-source replacement.',
      },
    ],
  },
  {
    id: 'podemos2025',
    party: 'Podemos',
    title: 'Proposición de Ley de modificación del IRPF (2025)',
    url: 'https://www.newtral.es/wp-content/uploads/2025/02/PL_MODIFICACION_LEY_IRPF_Podemos.pdf',
    note: 'proposalPodemosNote',
    date: '2025-02',
    status: 'unmodelled',
    verifiedAt: '2026-10-09',
    sourceType: 'secondary',
    limitations: ['Not enough supported parameters or eligibility inputs to calculate this proposal.'],
    history: [
      {
        date: '2026-10-09',
        description: 'Initial catalogue; secondary documents require primary-source replacement.',
      },
    ],
  },
  {
    id: 'pp2025deflation',
    party: 'PP',
    title: 'Proposición de Ley 622/000059 · deflactación del IRPF',
    date: '2025-02-20',
    url: 'https://www.congreso.es/public_oficiales/L15/SEN/BOCG/2025/BOCG_D_15_219_2014.PDF',
    note: 'proposalPpDeflationNote',
    status: 'unmodelled',
    verifiedAt: '2026-10-10',
    sourceType: 'official',
    limitations: [
      'Historical parliamentary proposal, not enacted law. The additional provision requests deflation of at least the first three bands, minima and personal deductions without specifying percentages or final amounts; no numerical scenario can be derived.',
    ],
    history: [
      {
        date: '2026-10-10',
        description:
          'Record Senate proposal published 20 February 2025, additional provision; do not invent a deflation factor.',
      },
    ],
  },
  {
    id: 'ciudadanos2023families',
    party: 'Ciudadanos',
    title: 'A por el segundo hijo · anuncio de deducciones familiares (2023)',
    date: '2023-05-04',
    url: 'https://www.ciudadanos-cs.org/prensa/ciudadanos-propone-el-plan-mas-ambicioso-de-fomento-de-la-natalidad-con-ayudas-directas-y-deducciones-fiscales-por-el-segundo-hijo/13363',
    note: 'proposalCiudadanosFamiliesNote',
    status: 'unmodelled',
    verifiedAt: '2026-10-10',
    sourceType: 'official',
    limitations: [
      'Historical announcement, not enacted law. The ten-point family deduction has no defined tax base, quota mechanism, limits or full eligibility rules. School expenses and employer contributions cannot be inferred from employee payroll inputs.',
    ],
    history: [
      {
        date: '2026-10-10',
        description:
          'Review official press release dated 4 May 2023; retain as informational without invented parameters.',
      },
    ],
  },
  {
    id: 'pp2026',
    party: 'PP',
    title: '29N 2026 · La Reconstrucción Nacional · medidas 177–179',
    date: '2026-11',
    url: 'https://www.pp.es/storage/2026/11/PROGRAMA-ELECTORAL-PP-2026-RECONSTRUCCION-NACIONAL.pdf#page=47',
    note: 'proposalPp2026Note',
    status: 'unmodelled',
    verifiedAt: '2026-12-08',
    sourceType: 'official',
    limitations: [
      'Programme measures 177–179: increased personal/family minima, SMI-linked exemption, deflation, and youth relief ages 18–35 (100/75/50/25% in first four tax-paying years). No replacement scale, deflation factor or new minimum amounts. Tax-paying-year history and full eligibility/mechanism are missing; no numerical scenario.',
    ],
    history: [
      {
        date: '2026-12-08',
        description:
          'Review official 29N 2026 sources; keep historical entries and distinguish programme text from campaign assumptions. Publication month only; election date is not a publication date.',
      },
    ],
  },
  {
    id: 'psoe2026',
    party: 'PSOE',
    title: '29N 2026 · La fuerza de la gente · medidas 88 y 134',
    date: '2026-11',
    url: 'https://www.psoe.es/media-content/2026/11/PROGRAMAPSOE29N26.pdf#page=37',
    note: 'proposalPsoe2026Note',
    status: 'unmodelled',
    verifiedAt: '2026-12-08',
    sourceType: 'official',
    limitations: [
      'Measure 88 (pp. 37–38): progressive state IRPF credit activated by rising prices; amount, activation test and income thresholds absent. Measure 134 (p. 50): refundable descendant credit and SMI protection; amounts, eligibility and phase-out absent. No replacement scale or withholding rules inferred.',
    ],
    history: [
      {
        date: '2026-12-08',
        description:
          'Review official 29N 2026 sources; keep historical entries and distinguish programme text from campaign assumptions. Publication month only; election date is not a publication date.',
      },
    ],
  },
  {
    id: 'vox2026',
    party: 'Vox',
    title: '29N 2026 · Es sentido común · medida 2, p. 9',
    date: '2026-11',
    url: 'https://www.voxespana.es/wp-content/uploads/2026/11/Programa-completo-A5-1.pdf#page=9',
    note: 'proposalVox2026Note',
    status: 'unmodelled',
    verifiedAt: '2026-12-08',
    sourceType: 'official',
    limitations: [
      'Programme measure 2 promises simpler/lower IRPF and child-related rate relief without a complete scale or formula. Official Almería campaign announcement of 19 November mentions 22,000 exempt and 15/25% around 70,000, but does not define the state/regional split, minimum mechanism or withholding procedure. These are separate sources, not permission to reuse bill 122/000084 (2024). The regional component is not assumed abolished.',
    ],
    history: [
      {
        date: '2026-12-08',
        description:
          'Review official 29N 2026 sources; keep historical entries and distinguish programme text from campaign assumptions. Publication month only; election date is not a publication date.',
      },
    ],
    additionalSources: [
      {
        title: 'Vox · anuncio de campaña, Almería',
        date: '2026-11-19',
        url: 'https://www.voxespana.es/noticias/vox-apuesta-por-una-bajada-fiscal-historica-y-menos-regulacion-ante-la-ruina-de-las-pymes-y-los-autonomos-20261119?provincia=almeria',
      },
    ],
  },
  {
    id: 'frenteamplio2026',
    party: 'Frente Amplio',
    title: '29N 2026 · Un programa como una casa · sección 3.3',
    date: '2026-11',
    url: 'https://frenteamplio.info/pdf/ProgramaFrenteAmplio.pdf',
    note: 'proposalFrenteAmplio2026Note',
    status: 'unmodelled',
    verifiedAt: '2026-12-08',
    sourceType: 'official',
    limitations: [
      'Programme section 3.3 promises tapering employment relief to 27,000; more bands from 120,000 reaching 52% from 300,000; convergence of capital and work taxation; removal of individual pension deductions. It lacks the taper formula, full bands, state/regional allocation and new withholding procedure.',
      'Official campaign calculator is a different evidence layer: it assumes linear tapering from 18,000 to 27,000 gross, also for self-employed; own intermediate general rates 47% (120,000–200,000), 50% (200,000–300,000), 52% thereafter; own savings scale 19–40%. These are calculator assumptions, not published programme parameters and are not implemented here.',
    ],
    history: [
      {
        date: '2026-12-08',
        description:
          'Review official 29N 2026 sources; keep historical entries and distinguish programme text from campaign assumptions. Publication month only; election date is not a publication date.',
      },
    ],
    additionalSources: [
      {
        title: 'Frente Amplio · programa, sección 3.3',
        date: '2026-12-01',
        url: 'https://frenteamplio.info/programa/irpf-y-rentas-del-capital/',
      },
      {
        title: 'Frente Amplio · calculadora de campaña y supuestos',
        date: '',
        url: 'https://frenteamplio.info/calculadora/',
      },
    ],
  },
];
