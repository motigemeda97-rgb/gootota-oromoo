export const LANGUAGES = {
  EN: 'en',
  OM: 'om',
}

export const translations = {
  en: {
    brand: {
      name: 'Gootota Oromoo',
      subtitle: 'Digital Historical Archive',
    },
    nav: {
      home: 'Home',
      heroes: 'Heroes',
      about: 'About',
      login: 'Login',
      languageLabel: 'Switch language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    badges: {
      placeholder: 'Placeholder Content',
      awaitingVerification: 'Awaiting Verified Record',
      comingSoon: 'Planned Section',
      verified: 'Verified Record',
    },
    hero: {
      eyebrow: 'Bilingual Digital Archive',
      title: 'Gootota Oromoo',
      tagline: 'Preserving Memory. Honoring Courage. Sharing History.',
      description:
        'A dedicated bilingual archive preserving the history, biographies, achievements, and lasting contributions of Oromo heroes for future generations.',
      primaryCta: 'Explore Heroes',
      secondaryCta: 'About the Archive',
      scrollCue: 'Scroll to Archive',
      notice: 'Initial layout preview — verified historical records will be added after editorial review.',
    },
    mission: {
      eyebrow: 'Archival Purpose',
      title: 'Built with Respect for Verified History',
      description:
        'Gootota Oromoo is designed as a careful, long-term digital sanctuary. Every future biography, photograph, and primary source will be reviewed, attributed, and presented in both Afaan Oromoo and English.',
      pillars: [
        {
          id: 'verified',
          title: 'Source Verification',
          description:
            'No fictional biographies or unverified claims. Records enter the archive only with documented historical context.',
        },
        {
          id: 'bilingual',
          title: 'Bilingual Preservation',
          description:
            'Every entry is structured to be read seamlessly in both Afaan Oromoo and English for global accessibility.',
        },
        {
          id: 'stewardship',
          title: 'Long-Term Stewardship',
          description:
            'Engineered on modern web infrastructure and Supabase storage to protect archival media and records for decades.',
        },
      ],
    },
    featured: {
      eyebrow: 'Featured Collection',
      title: 'Featured Heroes',
      subtitle:
        'This section is reserved for curated, verified historical profiles. Placeholder slots are shown below strictly to demonstrate the archive layout.',
      viewAll: 'View Archive Directory',
      portraitPlaceholder: 'Portrait Reserved',
      slotLabel: 'Archive Slot',
      statusLabel: 'Status: Pending Verification',
      metaPeriod: 'Era / Dates: To be verified',
      metaCategory: 'Contribution: To be documented',
      disclaimer:
        'Placeholder cards do not represent fictional or real individuals. Verified names, portraits, and biographies will populate this section from the database.',
    },
    archive: {
      eyebrow: 'Historical Archive',
      title: 'Archive Collections & Categories',
      subtitle:
        'An organized framework for cataloging historical records, biographies, primary documents, and oral traditions once verified materials are curated.',
      recordStatus: 'Pending records',
      browseNote: 'Collection indexing will be connected to PostgreSQL and Supabase Storage in upcoming milestones.',
      categories: [
        {
          id: 'biographies',
          index: '01',
          title: 'Verified Biographies',
          description:
            'Structured life histories documenting origins, leadership, key milestones, and verified citations.',
        },
        {
          id: 'documents',
          index: '02',
          title: 'Documents & Manuscripts',
          description:
            'Archival letters, publications, and historical texts preserved with transcription and provenance notes.',
        },
        {
          id: 'oral-history',
          index: '03',
          title: 'Oral History & Context',
          description:
            'Community memory and recorded narratives preserved alongside clear historical attribution.',
        },
        {
          id: 'heritage',
          index: '04',
          title: 'Cultural & Civic Contributions',
          description:
            'Lasting legacies across scholarship, literature, art, diplomacy, governance, and public service.',
        },
      ],
    },
    footer: {
      description:
        'A bilingual digital archive dedicated to preserving and sharing the history, biographies, achievements, and contributions of Oromo heroes.',
      navigationTitle: 'Navigation',
      statusTitle: 'Archive Status',
      statusText:
        'Foundation phase active. All entries displayed on this homepage are clearly marked placeholder content awaiting verified historical submission.',
      copyright: 'Gootota Oromoo. Digital Historical Archive.',
      languageNote: 'Available in Afaan Oromoo & English',
    },
    pages: {
      heroes: {
        eyebrow: 'Archive Directory',
        title: 'Heroes Directory',
        description:
          'The searchable, filterable heroes catalog will be implemented in an upcoming milestone using verified Supabase database records.',
        backHome: 'Return to Home',
      },
      about: {
        eyebrow: 'About the Project',
        title: 'About Gootota Oromoo',
        description:
          'Editorial guidelines, historical verification standards, contributor notes, and project governance will be published on this page.',
        backHome: 'Return to Home',
      },
      login: {
        eyebrow: 'Archive Administration',
        title: 'Curator Login',
        description:
          'Authentication is not yet enabled. Real Supabase authentication will be integrated in a future milestone—no placeholder or fake login is used here.',
        statusConfigured: 'Supabase environment variables detected. Authentication UI will be connected in the next milestone.',
        statusMissing: 'Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local when connecting backend services.',
        backHome: 'Return to Home',
      },
      notFound: {
        eyebrow: '404 — Page Not Found',
        title: 'Archival Record Not Found',
        description:
          'The page you requested does not exist in this archive yet. Please return to the homepage to continue exploring.',
        backHome: 'Return to Home',
      },
    },
    directory: {
      eyebrow: 'Archive Directory',
      title: 'Heroes Directory',
      subtitle:
        'Explore the structured catalog framework for Gootota Oromoo. All entries shown below are clearly marked placeholder slots demonstrating search, category, historical period filtering, and detail views until verified records are published.',
      notice:
        'Placeholder Preview: No real or fictional historical individuals are represented here. Verified biographies, portraits, and citations will replace these slots in a future database milestone.',
      searchLabel: 'Search archive',
      searchPlaceholder: 'Search by slot name or reference code…',
      clearSearch: 'Clear search',
      categoryLabel: 'Category',
      allCategories: 'All Categories',
      periodLabel: 'Historical Period',
      allPeriods: 'All Periods',
      resetFilters: 'Reset Filters',
      showingPrefix: 'Showing',
      showingOf: 'of',
      showingSuffix: 'records',
      loadingLabel: 'Loading archive records…',
      emptyTitle: 'No matching archive records',
      emptyDescription:
        'No entries match your current search query or selected filters. Try adjusting your criteria or resetting all filters.',
      viewRecord: 'View Record',
      plannedCategoryLabel: 'Planned Category',
      plannedPeriodLabel: 'Planned Period',
      categoryLabelCard: 'Category',
      periodLabelCard: 'Period',
      datesPending: 'Dates: To be verified',
      categories: {
        leadership: 'Leadership & Governance',
        scholarship: 'Scholarship & Education',
        'arts-literature': 'Arts & Literature',
        'civic-heritage': 'Civic & Cultural Heritage',
      },
      periods: {
        'early-era': 'Early Historical Era',
        '19th-century': '19th Century',
        'early-20th-century': 'Early 20th Century',
        'late-20th-century': 'Late 20th Century',
        contemporary: 'Contemporary Era',
      },
    },
    heroDetail: {
      backToDirectory: 'Back to Heroes Directory',
      placeholderBannerTitle: 'Placeholder Archival Record',
      placeholderBannerText:
        'This dynamic profile page currently holds no verified historical facts, name, portrait, or biography. Verified primary-source data will populate every section below once curated.',
      metadataTitle: 'Record Metadata',
      referenceCode: 'Reference Code',
      status: 'Verification Status',
      statusPlaceholder: 'Pending Verification',
      statusVerified: 'Verified',
      category: 'Planned Category',
      categoryVerified: 'Category',
      period: 'Historical Period',
      dates: 'Dates / Era',
      datesPending: 'To be verified',
      biographyTitle: 'Biography',
      biographyEmpty:
        'No verified biography has been entered for this archive slot yet.',
      achievementsTitle: 'Key Contributions & Achievements',
      achievementsEmpty:
        'Documented achievements and historical contributions will be listed here once verified.',
      sourcesTitle: 'Historical Sources & Attribution',
      sourcesEmpty:
        'Primary sources, archival citations, and editorial attribution notes will appear here after review.',
      previousRecord: 'Previous Slot',
      nextRecord: 'Next Slot',
      notFoundEyebrow: 'Record Not Found',
      notFoundTitle: 'Archival Entry Does Not Exist',
      notFoundDescription:
        'No hero record or placeholder slot matches this URL. Please return to the Heroes Directory to browse available entries.',
    },
    aboutPage: {
      hero: {
        eyebrow: 'About the Archive',
        title: 'Preserving Verified Memory for Future Generations',
        subtitle:
          'Gootota Oromoo is an independent, bilingual digital archive being built to document, preserve, and share the history, biographies, achievements, and lasting contributions of Oromo heroes with rigor and dignity.',
        disclaimer:
          'Independent Initiative: Gootota Oromoo does not claim affiliation with, endorsement by, or formal partnership with any university, government body, museum, or historical institution.',
      },
      mission: {
        eyebrow: 'Our Purpose',
        title: 'Mission',
        body:
          'To build a carefully curated, accessible, and bilingual digital sanctuary where verified biographies, achievements, historical records, and cultural contributions of Oromo heroes can be preserved accurately and shared freely in both Afaan Oromoo and English.',
      },
      vision: {
        eyebrow: 'Long-Term Horizon',
        title: 'Vision',
        body:
          'A trusted, lasting historical reference rooted in documented evidence—empowering students, researchers, families, and communities around the world to engage with Oromo history respectfully and clearly across generations.',
      },
      values: {
        eyebrow: 'Guiding Principles',
        title: 'Core Values',
        subtitle:
          'Every design decision, technical choice, and editorial policy in this archive is guided by five core commitments.',
        items: [
          {
            id: 'integrity',
            title: 'Historical Integrity',
            description:
              'We publish only verified information grounded in documented sources. We never invent biographies, dates, or achievements to fill empty space.',
          },
          {
            id: 'respect',
            title: 'Dignity & Respect',
            description:
              'Individuals, families, and communities are represented with thoughtful, accurate, and non-sensational historical language.',
          },
          {
            id: 'bilingual',
            title: 'Bilingual Parity',
            description:
              'Afaan Oromoo and English are treated with equal editorial care so heritage remains accessible to both native speakers and global readers.',
          },
          {
            id: 'transparency',
            title: 'Transparency',
            description:
              'Placeholder content, missing evidence, editorial revisions, and differing historical interpretations are always clearly labeled.',
          },
          {
            id: 'preservation',
            title: 'Stewardship',
            description:
              'Archival materials and records are structured for clarity, longevity, and careful migration rather than short-term trends.',
          },
        ],
      },
      preservation: {
        eyebrow: 'Preservation Goals',
        title: 'Protecting the Record Over Time',
        subtitle:
          'Digital preservation requires more than uploading text. Our framework is designed to capture context, provenance, and format durability from the start.',
        note:
          'Database storage, media archiving, and verified record publishing will be enabled in upcoming technical milestones.',
        items: [
          {
            id: 'biographies',
            title: 'Structured Biographies',
            description:
              'Consistent biographical templates documenting verified names, historical periods, contributions, and source citations.',
          },
          {
            id: 'documents',
            title: 'Primary Documents & Context',
            description:
              'Cataloging letters, publications, and historical records alongside metadata explaining origin, date, and provenance.',
          },
          {
            id: 'oral',
            title: 'Oral History Attribution',
            description:
              'Preserving oral traditions with explicit notes identifying context, narrators when appropriate, and how accounts relate to written records.',
          },
          {
            id: 'media',
            title: 'Careful Media Archiving',
            description:
              'Maintaining archival photographs with clear credit lines, resolution standards, and documented permissions before public display.',
          },
        ],
      },
      process: {
        eyebrow: 'How It Works',
        title: 'Community Contribution & Review Workflow',
        subtitle:
          'To protect historical accuracy, future community submissions will follow a transparent four-stage review process before appearing in the public archive.',
        futureNotice:
          'Note: Direct public submission forms and curator login tools are planned for a future phase and are not active yet.',
        steps: [
          {
            number: '01',
            title: 'Submission & Documentation',
            description:
              'Contributors propose a record accompanied by known facts, bilingual details if available, supporting references, and image permission notes.',
          },
          {
            number: '02',
            title: 'Source Verification',
            description:
              'Proposed dates, names, roles, and achievements are cross-checked against cited historical sources and clearly flagged where evidence is incomplete.',
          },
          {
            number: '03',
            title: 'Editorial & Bilingual Review',
            description:
              'Entries are reviewed for respectful tone, clear historical framing, and accurate wording in both Afaan Oromoo and English.',
          },
          {
            number: '04',
            title: 'Publication & Maintenance',
            description:
              'Approved records are published with provenance notes and remain open to documented corrections if stronger primary evidence emerges.',
          },
        ],
      },
      standards: {
        eyebrow: 'Editorial Standards',
        title: 'Policies Governing Every Archival Record',
        subtitle:
          'These standards define what belongs in Gootota Oromoo and how we safeguard accuracy, respect, and attribution once verified materials are added.',
        items: [
          {
            id: 'sources',
            number: '01',
            title: 'Historical Source Requirements',
            summary:
              'Every published biography or historical claim must cite traceable references—such as published scholarship, archival documents, reputable journalism, or documented oral-history collections.',
            points: [
              'Unattributed social media posts and anonymous rumors are not accepted as standalone proof.',
              'Oral histories are valued and clearly labeled with attribution and historical context rather than presented as anonymous fact.',
              'Where primary sources are unavailable or fragmentary, the archive states those limitations explicitly.',
            ],
          },
          {
            id: 'accuracy',
            number: '02',
            title: 'Accuracy & Fact-Checking',
            summary:
              'Names, spelling conventions, dates, locations, and roles are checked carefully across available sources before a record moves from placeholder status to verified status.',
            points: [
              'Alternative spellings or transliterations are documented consistently to aid discovery.',
              'Approximate dates are labeled explicitly (for example, when only a century or era is established).',
              'No factual gap is filled with speculation or invented narrative.',
            ],
          },
          {
            id: 'respect',
            number: '03',
            title: 'Respectful Historical Documentation',
            summary:
              'We aim for calm, dignified, and historically grounded writing that honors human complexity without hagiography, exaggeration, or derogatory framing.',
            points: [
              'Tone remains measured, fair, and accessible to readers of diverse backgrounds.',
              'Sensitive historical events are presented with appropriate context and care.',
              'Living individuals’ privacy and family dignity are respected in all biographical materials.',
            ],
          },
          {
            id: 'corrections',
            number: '04',
            title: 'Corrections & Disputed Claims',
            summary:
              'Historical scholarship evolves as new documents and research emerge. Gootota Oromoo treats corrections as a sign of archival integrity rather than failure.',
            points: [
              'Verified factual errors will be corrected promptly with transparent notes describing what changed.',
              'When reputable sources genuinely disagree on a date, event, or interpretation, the archive acknowledges the disagreement fairly instead of choosing one side silently.',
              'Substantive revisions are recorded with review dates once the database layer is active.',
            ],
          },
          {
            id: 'attribution',
            number: '05',
            title: 'Image Attribution & Copyright',
            summary:
              'Photographs, scans, and archival media will only be displayed when usage rights, provenance, and creator attribution are responsibly documented.',
            points: [
              'Each published image must carry credit information (photographer, archive, or license) wherever known.',
              'Copyrighted images will not be republished without permission or an applicable legal basis.',
              'Until verified, properly attributed imagery is available, reserved portrait placeholders are displayed honestly.',
            ],
          },
        ],
      },
      cta: {
        eyebrow: 'Explore the Archive',
        title: 'Continue to the Heroes Directory',
        description:
          'Browse the structured directory framework, test search and filtering, and inspect how verified profiles will be presented once records are curated.',
        primaryAction: 'Explore Heroes Directory',
        secondaryAction: 'Return to Home',
      },
    },
  },
  om: {
    brand: {
      name: 'Gootota Oromoo',
      subtitle: 'Kuusaa Seenaa Diijitaalaa',
    },
    nav: {
      home: 'Fuula Duraa',
      heroes: 'Gootota',
      about: "Waa'ee Keenya",
      login: 'Seeni',
      languageLabel: 'Afaan jijjiiri',
      openMenu: 'Baafata bani',
      closeMenu: 'Baafata cufi',
    },
    badges: {
      placeholder: 'Qabiyyee Bakka-bu’aa',
      awaitingVerification: 'Ragaa Mirkanaa’e Eegaa Jira',
      comingSoon: 'Kutaa Karoorfame',
      verified: 'Galmee Mirkanaa’e',
    },
    hero: {
      eyebrow: 'Kuusaa Seenaa Afaan Lamaan',
      title: 'Gootota Oromoo',
      tagline: 'Yaadannoo Kunuunsuu. Jagnummaa Kabajuu. Seenaa Qooduu.',
      description:
        'Seenaa, seena-jireenya, milkaa’inaafi gumaacha gootota Oromoo kunuunsuufi dhaloota dhufuuf qooduuf kan qophaa’e kuusaa seenaa diijitaalaa afaan lamaan.',
      primaryCta: 'Gootota Daawwadhu',
      secondaryCta: "Waa'ee Kuusaa",
      scrollCue: 'Gadi Bu’ii Ilaali',
      notice:
        'Mul’ata qindoomina jalqabaa — ragaan seenaa mirkanaa’an erga gulaalamee booda ni dabalama.',
    },
    mission: {
      eyebrow: 'Kaayyoo Kuusichaa',
      title: 'Seenaa Mirkanaa’eef Kabaja Qabuun Ijaarame',
      description:
        'Gootota Oromoo akka mana kuusaa diijitaalaa yeroo dheeraafi of-eeggannoon qindaa’eetti bocame. Seena-jireenyi, suuraafi maddi ragaa kamiyyuu mirkanaa’ee Afaan Oromoofi Ingiliffaan ni dhiyaata.',
      pillars: [
        {
          id: 'verified',
          title: 'Mirkaneessa Maddaa',
          description:
            'Seenaa sobaa ykn ragaa hin mirkanoofne hin qabu. Galmeen hundi madda seenaa qabatamaa waliin qofa kuusaa kana keessa gala.',
        },
        {
          id: 'bilingual',
          title: 'Kunuunsa Afaan Lamaan',
          description:
            'Galmeen hundi addunyaa maraaf akka qaqqabuuf Afaan Oromoofi Ingiliffaan qindaa’ee dhiyaata.',
        },
        {
          id: 'stewardship',
          title: 'Tursiisa Yeroo Dheeraa',
          description:
            'Ragaawwaniifi suuraawwan seenaa waggoota dheeraaf eeguuf teeknoolojii ammayyaafi kuusaa Supabase irratti hundaa’ee ijaarama.',
        },
      ],
    },
    featured: {
      eyebrow: 'Sassaabbii Filatamaa',
      title: 'Gootota Filataman',
      subtitle:
        'Kutaan kun galmeewwan seenaa mirkanaa’aniif kan qophaa’edha. Kaardiin armaan gadii qindoomina fuulaa agarsiisuuf qofa bakka-bu’aa ta’anii kaa’aman.',
      viewAll: 'Tarree Kuusaa Ilaali',
      portraitPlaceholder: 'Suuraan Eegamaa Jira',
      slotLabel: 'Bakka Galmee',
      statusLabel: 'Haala: Mirkaneessa Eegaa Jira',
      metaPeriod: 'Bara / Guyyaa: Mirkanaa’uuf jira',
      metaCategory: 'Gumaacha: Galmaa’uuf jira',
      disclaimer:
        'Kaardiin bakka-bu’aa kunneen namoota dhugaa ykn uumamoo hin bakka bu’an. Maqaawwan, suuraaleefi seena-jireenyi mirkanaa’an kuusaa daataa keessaa ni dhiyaatu.',
    },
    archive: {
      eyebrow: 'Kuusaa Seenaa',
      title: 'Ramaddiiwwaniifi Sassaabbii Kuusaa',
      subtitle:
        'Yeroo ragaan mirkanaa’an sassaabaman galmeewwan seenaa, seena-jireenya, barreeffamoota duriifi seenaa afoolaa qindoominaan kaa’uuf kan qophaa’e caasaadha.',
      recordStatus: 'Galmee eegaa jira',
      browseNote:
        'Qindoominni sassaabbii boqonnaalee itti aanan keessatti PostgreSQL fi Supabase Storage waliin walqabsiifama.',
      categories: [
        {
          id: 'biographies',
          index: '01',
          title: 'Seena-Jireenya Mirkanaa’e',
          description:
            'Seenaa jireenyaa dhaloota, hoogganummaa, tarkaanfiiwwan guguddoofi madda ragaa waliin qindaa’e.',
        },
        {
          id: 'documents',
          index: '02',
          title: 'Galmeewwaniifi Barreeffamoota',
          description:
            'Xalayaawwan seenaa, maxxansaaleefi barreeffamoota durii ibsa madda isaanii waliin eegaman.',
        },
        {
          id: 'oral-history',
          index: '03',
          title: 'Seenaa Afoolaafi Haala',
          description:
            'Yaadannoo hawaasaafi seenaawwan waraabaman qorannoofi mirkaneessa seenaa waliin kunuunfaman.',
        },
        {
          id: 'heritage',
          index: '04',
          title: 'Gumaacha Aadaafi Hawaasummaa',
          description:
            'Dhaala barnoota, og-barruu, aartii, dippiloomaasii, bulchiinsaafi tajaajila uummataa keessatti kaa’ame.',
        },
      ],
    },
    footer: {
      description:
        'Seenaa, seena-jireenya, milkaa’inaafi gumaacha gootota Oromoo kunuunsuufi qooduuf kan qophaa’e kuusaa seenaa diijitaalaa afaan lamaan.',
      navigationTitle: 'Baafata',
      statusTitle: 'Haala Kuusichaa',
      statusText:
        'Boqonnaa ijaarsa bu’uuraa irra jira. Qabiyyeen fuula kana irratti mul’atu hundi ragaa seenaa mirkanaa’e kan eegu bakka-bu’aadha.',
      copyright: 'Gootota Oromoo. Kuusaa Seenaa Diijitaalaa.',
      languageNote: 'Afaan Oromoofi Ingiliffaan ni argama',
    },
    pages: {
      heroes: {
        eyebrow: 'Tarree Kuusaa',
        title: 'Tarree Goototaa',
        description:
          'Tarreen goototaa barbaadamuufi filatamu boqonnaa itti aanu keessatti ragaa Supabase mirkanaa’e waliin ni ijaarama.',
        backHome: 'Gara Fuula Duraatti Deebi’i',
      },
      about: {
        eyebrow: "Waa'ee Pirojektichaa",
        title: "Waa'ee Gootota Oromoo",
        description:
          'Qajeelfamni gulaallii, ulaagaaleen mirkaneessa seenaa, ibsi gumaachitootaafi bulchiinsi pirojektichaa fuula kana irratti ni maxxanfama.',
        backHome: 'Gara Fuula Duraatti Deebi’i',
      },
      login: {
        eyebrow: 'Bulchiinsa Kuusaa',
        title: 'Seensa Gulaaltotaa',
        description:
          'Seensi ammayyuu hin banamne. Mirkaneessi eenyummaa Supabase dhugaa boqonnaa itti aanu keessatti ni dabala—seensi sobaa hin jiru.',
        statusConfigured:
          'Qindoominni naannoo Supabase argameera. Fuulli seensaa boqonnaa itti aanu keessatti ni walqabsiifama.',
        statusMissing:
          'Supabase ammayyuu hin qindaa’in. Yeroo backend walqabsiistu VITE_SUPABASE_URL fi VITE_SUPABASE_ANON_KEY gara .env.local keessatti dabali.',
        backHome: 'Gara Fuula Duraatti Deebi’i',
      },
      notFound: {
        eyebrow: '404 — Fuulli Hin Argamne',
        title: 'Galmeen Kuusaa Hin Argamne',
        description:
          'Fuulli ati barbaadde ammaaf kuusaa kana keessa hin jiru. Itti fufuuf gara fuula duraatti deebi’i.',
        backHome: 'Gara Fuula Duraatti Deebi’i',
      },
    },
    directory: {
      eyebrow: 'Tarree Kuusaa',
      title: 'Tarree Goototaa',
      subtitle:
        'Caasaa kuusaa Gootota Oromoo daawwadhu. Galmeen armaan gadii hundi hanga ragaan mirkanaa’an maxxanfamanitti barbaacha, ramaddii, bara seenaafi fuula ibsa bal’aa agarsiisuuf qofa bakka-bu’aa ta’anii kaa’aman.',
      notice:
        'Mul’ata Bakka-bu’aa: Namni seenaa dhugaa ykn uumamaan as keessatti hin ibsamne. Seena-jireenyi, suuraaleefi maddi ragaa mirkanaa’an boqonnaa kuusaa daataa itti aanu keessatti ni bakka bu’u.',
      searchLabel: 'Kuusaa barbaadi',
      searchPlaceholder: 'Maqaa bakka galmee ykn koodii wabiitiin barbaadi…',
      clearSearch: 'Barbaacha haqi',
      categoryLabel: 'Ramaddii',
      allCategories: 'Ramaddii Hunda',
      periodLabel: 'Bara Seenaa',
      allPeriods: 'Baroota Hunda',
      resetFilters: 'Calaltuu Haqi',
      showingPrefix: 'Kan mul’atu',
      showingOf: 'keessaa',
      showingSuffix: 'galmee',
      loadingLabel: 'Galmeewwan kuusaa fe’amaa jiru…',
      emptyTitle: 'Galmeen walsimu hin argamne',
      emptyDescription:
        'Barbaacha ykn calaltuu amma filatte waliin galmeen walsimu hin jiru. Jecha barbaachaa jijjiiri ykn calaltuu hunda haqi.',
      viewRecord: 'Galmee Ilaali',
      plannedCategoryLabel: 'Ramaddii Karoorfame',
      plannedPeriodLabel: 'Bara Karoorfame',
      categoryLabelCard: 'Ramaddii',
      periodLabelCard: 'Bara',
      datesPending: 'Guyyaa: Mirkanaa’uuf jira',
      categories: {
        leadership: 'Hoogganummaafi Bulchiinsa',
        scholarship: 'Qorannoofi Barnoota',
        'arts-literature': 'Aartiifi Og-barruu',
        'civic-heritage': 'Dhaala Aadaafi Hawaasummaa',
      },
      periods: {
        'early-era': 'Bara Seenaa Durii',
        '19th-century': 'Jaarraa 19ffaa',
        'early-20th-century': 'Jalqaba Jaarraa 20ffaa',
        'late-20th-century': 'Dhuma Jaarraa 20ffaa',
        contemporary: 'Bara Ammaa',
      },
    },
    heroDetail: {
      backToDirectory: 'Gara Tarree Goototaatti Deebi’i',
      placeholderBannerTitle: 'Galmee Kuusaa Bakka-bu’aa',
      placeholderBannerText:
        'Fuulli bal’inaan kun ammaaf ragaa seenaa mirkanaa’e, maqaa, suuraa ykn seena-jireenya hin qabu. Ragaan madda qabatamaa irraa mirkanaa’an erga qindaa’anii booda kutaalee armaan gadii guutu.',
      metadataTitle: 'Odeeffannoo Galmee',
      referenceCode: 'Koodii Wabii',
      status: 'Haala Mirkaneessaa',
      statusPlaceholder: 'Mirkaneessa Eegaa Jira',
      statusVerified: 'Mirkanaa’eera',
      category: 'Ramaddii Karoorfame',
      categoryVerified: 'Ramaddii',
      period: 'Bara Seenaa',
      dates: 'Guyyaa / Bara',
      datesPending: 'Mirkanaa’uuf jira',
      biographyTitle: 'Seena-Jireenya',
      biographyEmpty:
        'Bakka galmee kanaaf seena-jireenyi mirkanaa’e ammayyuu hin galmaa’in.',
      achievementsTitle: 'Gumaachaafi Milkaa’ina Ijoo',
      achievementsEmpty:
        'Milkaa’inaaleefi gumaachi seenaa galmaa’an erga mirkanaa’anii booda asitti tarreeffamu.',
      sourcesTitle: 'Maddoota Seenaafi Wabii',
      sourcesEmpty:
        'Maddoonni jalqabaa, wabiin kuusaafi ibsi gulaallii erga ilaalamanii booda asitti mul’atu.',
      previousRecord: 'Galmee Duraa',
      nextRecord: 'Galmee Itti Aanu',
      notFoundEyebrow: 'Galmeen Hin Argamne',
      notFoundTitle: 'Galmeen Kuusaa Kun Hin Jiru',
      notFoundDescription:
        'Teessoo kana waliin kan walsimu galmeen gootaa ykn bakka-bu’aan hin argamne. Galmeewwan jiran ilaaluuf gara Tarree Goototaatti deebi’i.',
    },
    aboutPage: {
      hero: {
        eyebrow: "Waa'ee Kuusaa",
        title: 'Yaadannoo Mirkanaa’e Dhaloota Dhufuuf Kunuunsuu',
        subtitle:
          'Gootota Oromoo seenaa, seena-jireenya, milkaa’inaafi gumaacha gootota Oromoo kabajaafi qulqullinaan galmeessuu, kunuunsuufi qooduuf kan ijaaramaa jiru kuusaa seenaa diijitaalaa walabaafi afaan lamaati.',
        disclaimer:
          'Tarkaanfii Walaba: Gootota Oromoo yuunivarsiitii, qaama mootummaa, muuziyamii ykn dhaabbata seenaa kamiyyuu waliin hidhata, deeggarsa ykn walitti dhufeenya qabaachuu hin himatu.',
      },
      mission: {
        eyebrow: 'Kaayyoo Keenya',
        title: 'Ergama',
        body:
          'Seena-jireenyi, milkaa’inni, galmeewwan seenaafi gumaachi aadaa gootota Oromoo mirkanaa’an sirriitti kunuunfamanii Afaan Oromoofi Ingiliffaan bilisaan akka dubbifaman mana kuusaa diijitaalaa of-eeggannoon qindaa’e ijaaruu.',
      },
      vision: {
        eyebrow: 'Mul’ata Yeroo Dheeraa',
        title: 'Mul’ata',
        body:
          'Ragaa qabatamaa irratti kan hundaa’e, barattoota, qorattoota, maatiifi hawaasa addunyaa maraaf seenaa Oromoo kabajaafi iftoominaan akka baratan kan gargaaru wabii seenaa amanamaafi yeroo dheeraaf turu ta’uu.',
      },
      values: {
        eyebrow: 'Qajeelfamoota Ijoo',
        title: 'Duudhaalee Bu’uuraa',
        subtitle:
          'Murteen qindoominaa, filannoon teeknoolojiifi imaammanni gulaallii kuusaa kana keessatti godhamu hundi waadaalee ijoo shaniin hogganama.',
        items: [
          {
            id: 'integrity',
            title: 'Amanamummaa Seenaa',
            description:
              'Odeeffannoo madda galmaa’e irratti hundaa’ee mirkanaa’e qofa maxxansina. Bakka duwwaa guutuuf seena-jireenya, guyyaa ykn milkaa’ina hin uumnu.',
          },
          {
            id: 'respect',
            title: 'Kabajaafi Safuu',
            description:
              'Namoonni, maatiinifi hawaasni afaan seenaa bilchaataa, sirriifi ulfina qabuun ni ibsamu.',
          },
          {
            id: 'bilingual',
            title: 'Walqixxummaa Afaan Lamaan',
            description:
              'Afaan Oromoofi Ingiliffi xiyyeeffannoo gulaallii walqixaatiin qindaa’uun seenaan dubbiftoota naannoofi addunyaa maraaf akka qaqqabu taasifama.',
          },
          {
            id: 'transparency',
            title: 'Iftoomina',
            description:
              'Qabiyyeen bakka-bu’aa, hir’inni ragaa, sirreeffamni gulaalliifi yaadni seenaa adda addaa yeroo hunda ifatti ni agarsiifamu.',
          },
          {
            id: 'preservation',
            title: 'Tursiisa Yeroo Dheeraa',
            description:
              'Galmeewwan kuusaa qulqullina, turtiifi jijjiirraa gara fuula duraatiif akka mijatanitti qindaa’anii ijaaramu.',
          },
        ],
      },
      preservation: {
        eyebrow: 'Galma Kunuunsaa',
        title: 'Galmee Seenaa Yeroo Dheeraaf Eeguu',
        subtitle:
          'Kunuunsi diijitaalaa barreeffama fe’uu qofa miti. Caasaan keenya jalqaba irraa kaasee haala seenaa, maddaafi turtii odeeffannoo eeguuf bocame.',
        note:
          'Kuusaan daataa, kunuunsi suuraafi maxxansi galmee mirkanaa’anii boqonnaalee teeknikaa itti aanan keessatti ni banamu.',
        items: [
          {
            id: 'biographies',
            title: 'Seena-Jireenya Qindaa’e',
            description:
              'Ulaagaa walfakkaataa maqaa mirkanaa’e, bara seenaa, gumaachaafi wabii maddaa galmeessu.',
          },
          {
            id: 'documents',
            title: 'Barreeffamoota Durii fi Haala',
            description:
              'Xalayaawwan, maxxansaaleefi galmeewwan seenaa odeeffannoo madda isaanii, baraafi seenaa argama isaanii waliin qindeessuu.',
          },
          {
            id: 'oral',
            title: 'Wabii Seenaa Afoolaa',
            description:
              'Seenaa afoolaa haala seenaa, yeroo barbaachisutti odeeffannoo himtootaafi walitti dhufeenya barreeffamoota waliin qabu ifatti galmeessuun eeguu.',
          },
          {
            id: 'media',
            title: 'Kunuunsa Suuraa Of-eeggannoo Qabu',
            description:
              'Suuraawwan seenaa madda isaanii, qulqullinaafi hayyama itti fayyadamaa mirkanaa’e waliin eeguu.',
          },
        ],
      },
      process: {
        eyebrow: 'Akkaataa Itti Hojjetu',
        title: 'Adeemsa Gumaacha Hawaasaafi Gulaallii',
        subtitle:
          'Sirrummaa seenaa eeguuf, gumaachi hawaasaa gara fuula duraatti dhiyaatu osoo hin maxxanfamin dura adeemsa gulaallii ifaa sadarkaa afurii keessa darba.',
        futureNotice:
          'Hubachiisa: Unki ergaa gumaachaa kallattiifi seensi gulaaltotaa boqonnaa gara fuula duraatiif karoorfamaniiru; ammaaf hin banamne.',
        steps: [
          {
            number: '01',
            title: 'Erguufi Ragaa Qindeessuu',
            description:
              'Gumaachitoonni dhugaawwan beekaman, yoo jiraate ibsa afaan lamaan, wabiilee deeggaraafi ibsa hayyama suuraa waliin galmee dhiyeessu.',
          },
          {
            number: '02',
            title: 'Mirkaneessa Maddaa',
            description:
              'Guyyoonni, maqaawwan, gaheewwaniifi milkaa’inni dhiyaatan maddoota eeraman waliin ni mirkanaa’u; bakki ragaan itti hir’atu ifatti ni mallatteeffama.',
          },
          {
            number: '03',
            title: 'Gulaallii Afaan Lamaan',
            description:
              'Galmeen kabaja, haala seenaa ifa ta’eefi jechoota sirrii Afaan Oromoofi Ingiliffaan qophaa’uun ni ilaalamu.',
          },
          {
            number: '04',
            title: 'Maxxansaafi Kunuunsa',
            description:
              'Galmeewwan mirkanaa’an ibsa madda isaanii waliin ni maxxanfamu; ragaan cimaan haaraan yoo argames sirreeffamaaf banaa ta’anii turu.',
          },
        ],
      },
      standards: {
        eyebrow: 'Ulaagaalee Gulaallii',
        title: 'Imaammata Galmee Kuusaa Hunda Bulchu',
        subtitle:
          'Ulaagaaleen kunneen maal akka Gootota Oromoo keessatti galuu qabuufi yeroo ragaan mirkanaa’an dabalamaan sirrummaa, kabajaafi wabii akkamitti akka eegnu ibsu.',
        items: [
          {
            id: 'sources',
            number: '01',
            title: 'Ulaagaalee Madda Seenaa',
            summary:
              'Seena-jireenyi ykn yaadni seenaa maxxanfamu hundi wabii hordofamu—kan akka qorannoo maxxanfame, galmee kuusaa, gaazexessummaa amanamaa ykn sassaabbii seenaa afoolaa galmaa’e—eeruu qaba.',
            points: [
              'Maxxansi miidiyaa hawaasaa madda hin qabnefi oduun maqaa hin qabne akka ragaa qofaa ta’etti hin fudhatamu.',
              'Seenaan afoolaa ni kabajama; garuu akka dhugaa madda hin qabneetti osoo hin taane wabii fi haala seenaa waliin ifatti ni ibsama.',
              'Bakka maddi jalqabaa hin argamne ykn hir’uu ta’etti daangaan sun ifatti ni ibsama.',
            ],
          },
          {
            id: 'accuracy',
            number: '02',
            title: 'Sirrummaafi Mirkaneessa Dhugaa',
            summary:
              'Galmeen haala bakka-bu’aa irraa gara mirkanaa’aatti osoo hin cehin dura maqaawwan, qubeeffanni, guyyoonni, bakkeewwaniifi gaheewwan maddoota jiran irratti of-eeggannoon ni mirkanaa’u.',
            points: [
              'Barreeffamni maqaa garaagaraa yoo jiraate barbaachaaf akka mijatuuf qindoominaan ni galmaa’a.',
              'Guyyoonni tilmaamaa (fakkeenyaaf jaarraa ykn barri qofti yoo beekame) ifatti mallatteeffamu.',
              'Bakka ragaan itti hir’ate yaada tilmaamaa ykn seenaa uumamaatiin hin guutamu.',
            ],
          },
          {
            id: 'respect',
            number: '03',
            title: 'Galmeessa Seenaa Kabaja Qabu',
            summary:
              'Barreeffama tasgabbaa’aa, ulfina qabuufi ragaa seenaa irratti hundaa’e—ol-kaasuu sobaa ykn arrabsoo irraa bilisa ta’e—dhiyeessuuf hojjenna.',
            points: [
              'Haalli barreeffamaa madaalamaa, haqaafi dubbiftoota hundaaf hubatamaa ta’a.',
              'Taateewwan seenaa ulfaatoon haalaafi of-eeggannoo barbaachisu waliin dhiyaatu.',
              'Kabajni maatiifi dhuunfaan namoota lubbuun jiranii odeeffannoo hunda keessatti ni eegama.',
            ],
          },
          {
            id: 'corrections',
            number: '04',
            title: 'Sirreeffamaafi Yaada Wal-mormii',
            summary:
              'Qorannoon seenaa yeroo ragaan haaraan argamu ni guddachaa deema. Gootota Oromoo sirreeffama akka mallattoo amanamummaa kuusaatti ilaala.',
            points: [
              'Dogoggorri dhugaa mirkanaa’e ibsa ifaa maal akka jijjiirame agarsiisu waliin dafee ni sirreeffama.',
              'Yeroo maddoonni amanamoon guyyaa, taatee ykn hiika irratti wal-morman gara tokkotti callisanii goruu mannaa wal-mormii sana ifatti ni ibsina.',
              'Yeroo kuusaan daataa hojii eegalu fooyya’insi guguddoon guyyaa gulaallii waliin ni galmaa’u.',
            ],
          },
          {
            id: 'attribution',
            number: '05',
            title: 'Wabii Suuraafi Mirga Waraabbii',
            summary:
              'Suuraawwan, iskaanonniifi miidiyaan kuusaa kan mul’atan yeroo mirgi itti fayyadamaa, maddiifi abbaan suuraa of-eeggannoon galmaa’an qofadha.',
            points: [
              'Suuraan maxxanfamu hundi bakka beekamutti odeeffannoo abbaa suuraa, kuusaa ykn hayyama qabaachuu qaba.',
              'Suuraan mirga waraabbiitiin eegame hayyama malee ykn bu’uura seeraa malee hin maxxanfamu.',
              'Hanga suuraan mirkanaa’eefi wabii qabu argamutti bakki suuraa bakka-bu’aa ifatti ni agarsiifama.',
            ],
          },
        ],
      },
      cta: {
        eyebrow: 'Kuusaa Daawwadhu',
        title: 'Gara Tarree Goototaatti Itti Fufi',
        description:
          'Caasaa tarree kuusaa daawwadhu, barbaachaafi calaltuu yaali, akkasumas yeroo galmeen qindaa’an fuulli mirkanaa’e akkamitti akka mul’atu ilaali.',
        primaryAction: 'Tarree Goototaa Daawwadhu',
        secondaryAction: 'Gara Fuula Duraatti Deebi’i',
      },
    },
  },
}
