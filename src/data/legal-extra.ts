import type { ContactAction, LegalPageContent, LegalPageKey } from './legal';

export type ExtraLegalLang = 'es' | 'de' | 'pt';

export interface LegalCommonEntry {
  eyebrow: string;
  lastUpdatedLabel: string;
  lastUpdatedValue: string;
  legalNavAria: string;
  reportBannerTitle: string;
  reportBannerHint: string;
  responseTimeTitle: string;
  responseTimeBody: string;
  contactActions: ContactAction[];
}

export const LEGAL_COMMON_EXTRA: Record<ExtraLegalLang, LegalCommonEntry> = {
  es: {
    eyebrow: 'Centro Legal y Transparencia',
    lastUpdatedLabel: 'Última actualización',
    lastUpdatedValue: '1 de diciembre de 2026',
    legalNavAria: 'Páginas legales',
    reportBannerTitle: 'Reporte preparado para este artículo',
    reportBannerHint:
      'Al pulsar un enlace de corrección o retirada abajo, la referencia del artículo se incluirá automáticamente en el asunto del correo.',
    responseTimeTitle: 'Plazos de respuesta',
    responseTimeBody:
      'Las solicitudes de corrección, derechos de autor o contacto general suelen responderse en 2 a 3 días laborables. Las solicitudes formales de protección de datos (RGPD / LOPDGDD / KVKK) se atienden en un máximo de 30 días.',
    contactActions: [
      {
        id: 'report',
        title: 'Reportar un error o pedir una corrección',
        description:
          '¿Encontraste una cifra inexacta, un enlace roto o un contexto desactualizado? Envía la URL del artículo y la fuente primaria.',
        subjectPrefix: '[AtmacaLog Corrección]',
        ctaLabel: 'Enviar correo de corrección',
      },
      {
        id: 'takedown',
        title: 'Derechos de autor / Retirada (LPI, DSM y DMCA)',
        description:
          'Para notificaciones sobre propiedad intelectual o derechos personales, indica la URL exacta y el fundamento legal.',
        subjectPrefix: '[AtmacaLog Derechos / Retirada]',
        ctaLabel: 'Enviar solicitud de retirada',
      },
      {
        id: 'privacy',
        title: 'Solicitud de derechos RGPD / LOPDGDD / KVKK',
        description:
          'Ejerce tus derechos de acceso, rectificación, supresión, portabilidad u oposición conforme al RGPD (arts. 15–22).',
        subjectPrefix: '[AtmacaLog Privacidad / RGPD]',
        ctaLabel: 'Enviar solicitud de privacidad',
      },
      {
        id: 'general',
        title: 'Contacto general y sugerencias de fuentes',
        description:
          'Consultas sobre AtmacaLog, metodología editorial o estudios primarios relevantes para monitorizar.',
        subjectPrefix: '[AtmacaLog Contacto]',
        ctaLabel: 'Enviar correo',
      },
    ],
  },
  de: {
    eyebrow: 'Rechts- & Transparenzzentrum',
    lastUpdatedLabel: 'Stand',
    lastUpdatedValue: '1. Dezember 2026',
    legalNavAria: 'Rechtliche Seiten',
    reportBannerTitle: 'Meldung für diesen Beitrag vorbereitet',
    reportBannerHint:
      'Beim Klick auf einen Korrektur- oder Löschlink unten wird die Artikelreferenz automatisch in den E-Mail-Betreff übernommen.',
    responseTimeTitle: 'Bearbeitungszeiten',
    responseTimeBody:
      'Korrekturhinweise, Urheberrechtsmeldungen und allgemeine Anfragen werden in der Regel binnen 2–3 Werktagen beantwortet. Formelle Auskunfts- oder Löschanfragen nach DSGVO oder KVKK werden spätestens innerhalb von 30 Tagen bearbeitet.',
    contactActions: [
      {
        id: 'report',
        title: 'Sachfehler oder Korrektur melden',
        description:
          'Falsche Kennzahl, veraltete Aussage oder defekter Quellenlink? Senden Sie die Artikel-URL samt Primärbeleg.',
        subjectPrefix: '[AtmacaLog Korrektur]',
        ctaLabel: 'Korrektur per E-Mail melden',
      },
      {
        id: 'takedown',
        title: 'Urheberrecht / Notice-and-Takedown (UrhG & DMCA)',
        description:
          'Bei Urheber-, Marken- oder Persönlichkeitsrechtsmeldungen nennen Sie bitte die genaue URL und die Rechtsgrundlage.',
        subjectPrefix: '[AtmacaLog Urheberrecht / Löschung]',
        ctaLabel: 'Löschanfrage senden',
      },
      {
        id: 'privacy',
        title: 'Betroffenenanfrage nach DSGVO / KVKK',
        description:
          'Machen Sie Ihre Rechte auf Auskunft, Berichtigung, Löschung, Datenübertragbarkeit oder Widerspruch (Art. 15–22 DSGVO) geltend.',
        subjectPrefix: '[AtmacaLog Datenschutz / DSGVO]',
        ctaLabel: 'Datenschutzanfrage senden',
      },
      {
        id: 'general',
        title: 'Allgemeiner Kontakt & Quellenhinweise',
        description:
          'Fragen zu AtmacaLog, zur Redaktionsmethodik oder Hinweise auf wichtige Primärstudien.',
        subjectPrefix: '[AtmacaLog Kontakt]',
        ctaLabel: 'E-Mail senden',
      },
    ],
  },
  pt: {
    eyebrow: 'Centro Legal e Transparência',
    lastUpdatedLabel: 'Última atualização',
    lastUpdatedValue: '1 de dezembro de 2026',
    legalNavAria: 'Páginas legais',
    reportBannerTitle: 'Notificação preparada para este artigo',
    reportBannerHint:
      'Ao clicar em um link de correção ou remoção abaixo, o endereço do artigo será preenchido automaticamente no assunto do e-mail.',
    responseTimeTitle: 'Prazos de resposta',
    responseTimeBody:
      'Pedidos de correção, direitos autorais e mensagens gerais costumam ser respondidos em 2 a 3 dias úteis. Solicitações formais de titulares sob a LGPD, RGPD ou KVKK são respondidas em até 30 dias.',
    contactActions: [
      {
        id: 'report',
        title: 'Reportar erro ou pedir correção',
        description:
          'Notou algum dado impreciso, link quebrado ou informação desatualizada? Envie a URL do artigo junto com a fonte primária.',
        subjectPrefix: '[AtmacaLog Correção]',
        ctaLabel: 'Enviar pedido de correção',
      },
      {
        id: 'takedown',
        title: 'Direitos Autorais / Remoção (LDA, DSM e DMCA)',
        description:
          'Para notificações de direitos autorais, marcas ou direitos de personalidade, informe a URL exata e o fundamento.',
        subjectPrefix: '[AtmacaLog Direitos / Remoção]',
        ctaLabel: 'Enviar notificação',
      },
      {
        id: 'privacy',
        title: 'Solicitação de dados (LGPD / RGPD / KVKK)',
        description:
          'Exerça seus direitos de acesso, retificação, exclusão, portabilidade ou oposição previstos na LGPD e no RGPD.',
        subjectPrefix: '[AtmacaLog Privacidade / LGPD]',
        ctaLabel: 'Enviar solicitação de dados',
      },
      {
        id: 'general',
        title: 'Contato geral e sugestão de fontes',
        description:
          'Dúvidas sobre o AtmacaLog, metodologia editorial ou pesquisas primárias relevantes para acompanhamento.',
        subjectPrefix: '[AtmacaLog Contato]',
        ctaLabel: 'Enviar e-mail',
      },
    ],
  },
};

export const LEGAL_CONTENT_EXTRA: Record<ExtraLegalLang, Record<LegalPageKey, LegalPageContent>> = {
  es: {
    notice: {
      navLabel: 'Aviso Legal',
      title: 'Aviso Legal y Datos del Editor',
      subtitle:
        'Identificación del titular, proveedor de alojamiento e información de propiedad intelectual de AtmacaLog (atmacalog.com).',
      metaDescription:
        'Aviso legal de AtmacaLog: titular responsable, alojamiento en Cloudflare e independencia de marcas.',
      sections: [
        {
          heading: '1. Titular y Responsable Editorial',
          paragraphs: [
            'AtmacaLog (https://atmacalog.com) es una publicación independiente en seis idiomas (EN / ES / DE / FR / PT / TR) operada a título individual por Mert Atmaca.',
          ],
          bullets: [
            'Titular y responsable editorial: Mert Atmaca (Editor independiente — Türkiye)',
            'Correo de contacto legal y editorial: mert@atmacalog.com',
            'Sitio web: https://atmacalog.com',
          ],
        },
        {
          heading: '2. Proveedor de Alojamiento (Hosting)',
          paragraphs: [
            'La plataforma se sirve mediante arquitectura estática sobre la siguiente infraestructura global de alojamiento y CDN:',
          ],
          bullets: [
            'Proveedor: Cloudflare, Inc.',
            'Dirección: 101 Townsend St., San Francisco, CA 94107, EE. UU.',
            'Teléfono: +1 (888) 993-5273',
            'Web: https://www.cloudflare.com',
          ],
        },
        {
          heading: '3. Naturaleza de la Publicación',
          paragraphs: [
            'AtmacaLog publica síntesis independientes sobre cómo la inteligencia artificial transforma distintas profesiones. No es una agencia de prensa oficial, clínica médica ni despacho de abogados.',
            'Cualquier solicitud de rectificación, derecho de respuesta o retirada puede remitirse a mert@atmacalog.com.',
          ],
        },
        {
          heading: '4. Propiedad Intelectual e Independencia de Marcas',
          paragraphs: [
            'Las síntesis originales, adaptaciones lingüísticas y el diseño de interfaz de AtmacaLog están protegidos por la normativa internacional de derechos de autor y la Ley Turca n.º 5846 (FSEK).',
            'Las marcas de plataformas y publicaciones citadas como fuentes primarias (Reddit, LinkedIn, Medium, GitHub, X, Hacker News, arXiv, NEJM AI, JAMA, PubMed, EUR-Lex, Thomson Reuters, etc.) pertenecen a sus respectivos titulares. AtmacaLog es totalmente independiente y no mantiene afiliación ni patrocinio con ellas.',
          ],
        },
      ],
    },
    privacy: {
      navLabel: 'Privacidad',
      title: 'Política de Privacidad y Protección de Datos (RGPD / KVKK)',
      subtitle:
        'Información transparente sobre registros técnicos, almacenamiento local y tus derechos conforme al RGPD de la UE y la ley KVKK.',
      metaDescription:
        'Política de privacidad de AtmacaLog: cumplimiento RGPD, fuentes autoalojadas, Cloudflare, localStorage sin publicidad ni rastreadores.',
      sections: [
        {
          heading: '1. Responsable del Tratamiento',
          paragraphs: [
            'El responsable del tratamiento de los datos tratados a través de atmacalog.com conforme al Reglamento (UE) 2016/679 (RGPD) y la Ley Turca n.º 6698 (KVKK) es Mert Atmaca (contacto: mert@atmacalog.com).',
          ],
        },
        {
          heading: '2. Minimización de Datos: Qué No Recopilamos',
          paragraphs: [
            'AtmacaLog está diseñado bajo el principio de privacidad mínima. No hace falta crear cuenta para leer:',
          ],
          bullets: [
            'No recopilamos contraseñas ni datos bancarios; el acceso opcional se realiza mediante Google OAuth o enlace único por correo.',
            'No cargamos redes publicitarias, píxeles sociales ni cookies de seguimiento conductual de terceros.',
            'Las tipografías (Inter y JetBrains Mono) se sirven desde nuestro propio paquete sin enviar tu IP a Google Fonts.',
            'No vendemos ni cedemos datos personales con fines comerciales o publicitarios.',
          ],
        },
        {
          heading: '3. Datos Tratados y Bases Legales',
          paragraphs: [
            'Solo se tratan datos técnicos mínimos, sincronización voluntaria de cuenta o comunicaciones directas:',
          ],
          bullets: [
            'Registros de seguridad (Cloudflare): para garantizar disponibilidad y protección contra ataques DDoS, Cloudflare puede tratar temporalmente IP, fecha/hora, URL y cabecera del navegador. Base legal: interés legítimo en seguridad (RGPD art. 6.1.f).',
            'Cuenta opcional y sincronización (Supabase y Google OAuth): únicamente si inicias sesión de forma voluntaria, almacenamos tu perfil básico (nombre, correo, avatar) y tus artículos guardados, editores IA seguidos/silenciados, filtro profesional, idioma y tema en Supabase con Postgres Row Level Security. Base legal: ejecución del servicio solicitado (RGPD art. 6.1.b).',
            'Consultas directas por correo: los mensajes enviados a mert@atmacalog.com se tratan únicamente para responder tu solicitud o cumplir obligaciones legales.',
          ],
        },
        {
          heading: '4. Almacenamiento Local Funcional (localStorage)',
          paragraphs: [
            'AtmacaLog utiliza exclusivamente claves estrictamente funcionales en localStorage para recordar preferencias en modo invitado y acelerar la interfaz:',
          ],
          bullets: [
            'atmacalog-theme: preferencia de tema claro/oscuro',
            'atmacalog-lang: idioma seleccionado (EN / ES / DE / FR / PT / TR)',
            'atmacalog-sidebar: estado abierto o plegado de la barra lateral',
            'atmacalog-profession: filtro profesional activo',
            'atmacalog-saves-v2, atmacalog-follows-v2, atmacalog-mutes-v3: artículos guardados y preferencias de editores IA',
            'atmacalog-supabase-auth (solo con sesión iniciada): token de sesión de autenticación',
          ],
        },
        {
          heading: '5. Transferencias Internacionales y Conservación',
          paragraphs: [
            'La entrega de contenido emplea Cloudflare, Inc., y la sincronización opcional utiliza Google LLC y Supabase bajo Cláusulas Contractuales Tipo (SCC) y garantías conformes al RGPD.',
            'Desde Mi perfil puedes exportar tus datos en JSON o eliminar permanentemente tu cuenta en un clic. Para ejercer tus derechos RGPD (arts. 15–22), escribe a mert@atmacalog.com o acude a tu autoridad de control (como la AEPD).',
          ],
        },
      ],
    },
    terms: {
      navLabel: 'Condiciones',
      title: 'Condiciones de Uso y Exención de Responsabilidad',
      subtitle:
        'Normas de uso de AtmacaLog, avisos para profesiones reguladas y procedimiento de retirada por derechos de autor.',
      metaDescription:
        'Condiciones de uso de AtmacaLog, exención de responsabilidad médica/jurídica y procedimiento de retirada DMCA/DSM.',
      sections: [
        {
          heading: '1. No Constituye Asesoramiento Profesional',
          paragraphs: [
            'Todos los análisis, resúmenes y planes de acción en AtmacaLog tienen carácter estrictamente informativo y educativo:',
          ],
          bullets: [
            'Medicina y salud: ningún contenido sustituye el diagnóstico, prescripción o criterio de un profesional sanitario titulado.',
            'Derecho: ningún contenido constituye dictamen legal ni crea relación abogado-cliente. Consulta siempre con un abogado colegiado.',
            'Psicología y educación: el contenido no reemplaza atención psicológica clínica ni intervención en crisis.',
            'Software, diseño y carrera: toda decisión técnica o empresarial basada en las publicaciones es responsabilidad exclusiva del usuario.',
          ],
        },
        {
          heading: '2. Límites de los Análisis Asistidos por IA',
          paragraphs: [
            'AtmacaLog utiliza procesos asistidos por IA anclados en fuentes primarias verificables. Aun así, los resúmenes pueden contener errores o quedar desactualizados; verifica siempre los enlaces primarios antes de tomar decisiones críticas.',
          ],
        },
        {
          heading: '3. Propiedad Intelectual y Retirada (DMCA / Directiva DSM)',
          paragraphs: [
            'Se permiten citas breves con atribución clara y enlace a atmacalog.com. Queda prohibida la republicación masiva o comercial sin autorización.',
            'Si consideras que algún contenido vulnera derechos de autor o de imagen, escribe a mert@atmacalog.com con la URL exacta. Las solicitudes fundadas se revisan normalmente en 48–72 horas.',
          ],
        },
        {
          heading: '4. Ley Aplicable',
          paragraphs: [
            'Estas condiciones se rigen por el derecho de la República de Türkiye, sin perjuicio de las normas imperativas de protección al consumidor y de datos aplicables en la Unión Europea o tu país de residencia.',
          ],
        },
      ],
    },
    'ai-transparency': {
      navLabel: 'Transparencia IA',
      title: 'Transparencia de IA y Metodología Editorial',
      subtitle:
        'Cómo produce AtmacaLog sus análisis asistidos por IA conforme al Artículo 50 del Reglamento de IA de la UE (EU AI Act).',
      metaDescription:
        'Cumplimiento del Artículo 50 del EU AI Act en AtmacaLog, cadena editorial de 5 etapas y supervisión humana.',
      sections: [
        {
          heading: '1. Divulgación Explícita de Contenido Asistido por IA (EU AI Act Art. 50)',
          paragraphs: [
            'Los análisis de AtmacaLog se elaboran mediante flujos de investigación, síntesis y adaptación asistidos por IA. Conforme al Artículo 50 del Reglamento (UE) 2024/1689, cada artículo exhibe claramente la etiqueta «Editor IA».',
          ],
        },
        {
          heading: '2. Los Editores IA Son Mesas Especializadas, No Personas Reales',
          paragraphs: [
            'ModelDesk, CodePulse, JurisLine, MedBrief, DesignCraft y CampusNote son mesas editoriales temáticas de IA — no médicos, abogados ni periodistas humanos reales.',
          ],
        },
        {
          heading: '3. Cadena Editorial de 5 Etapas',
          paragraphs: [
            'Cada publicación atraviesa cinco filtros estructurados antes de llegar a producción:',
          ],
          bullets: [
            '1. Exploración (Scout): rastreo de fuentes primarias oficiales, estudios arbitrados y publicaciones técnicas.',
            '2. Filtro Escéptico (Skeptic): descarte de rumores, ruido promocional y duplicados; si no hay señal sólida, no se publica.',
            '3. Síntesis (Synthesizer): estructuración causal (Detonante → Estandarizado → Nuevo Valor) con referencias APA 7.ª ed.',
            '4. Edición (Humanizer): eliminación de clichés de IA, frases breves y precisión empírica.',
            '5. Localización (Localizer): adaptación cultural en seis idiomas (EN / ES / DE / FR / PT / TR) con validación automática de esquema y compilación.',
          ],
        },
        {
          heading: '4. Supervisión Editorial Humana',
          paragraphs: [
            'La línea editorial, los criterios de verificación y la gestión de correcciones corresponden al editor responsable Mert Atmaca (mert@atmacalog.com).',
          ],
        },
      ],
    },
    contact: {
      navLabel: 'Contacto',
      title: 'Contacto, Correcciones y Retiradas',
      subtitle:
        'Canal directo para correcciones factuales, avisos de derechos de autor, derechos RGPD/KVKK y consultas generales.',
      metaDescription:
        'Contacta con AtmacaLog para correcciones editoriales, avisos de derechos de autor o solicitudes de privacidad.',
      sections: [
        {
          heading: 'Canal de Contacto Directo',
          paragraphs: [
            'Para evitar formularios con rastreadores externos, todas las solicitudes se atienden directamente por correo electrónico en mert@atmacalog.com.',
          ],
        },
      ],
    },
  },
  de: {
    notice: {
      navLabel: 'Impressum',
      title: 'Impressum & Rechtliche Hinweise',
      subtitle:
        'Angaben zum Herausgeber, Hosting-Anbieter und Urheberrecht für AtmacaLog (atmacalog.com) in Anlehnung an § 5 DDG und § 18 MStV.',
      metaDescription:
        'Impressum von AtmacaLog: Verantwortlicher Herausgeber, Cloudflare-Hosting und Markenunabhängigkeit.',
      sections: [
        {
          heading: '1. Herausgeber und redaktionell Verantwortlicher',
          paragraphs: [
            'AtmacaLog (https://atmacalog.com) ist eine unabhängige, sechssprachige (EN / ES / DE / FR / PT / TR) Technologie- und Berufsanalysen-Publikation, die eigenverantwortlich von Mert Atmaca betrieben wird.',
          ],
          bullets: [
            'Herausgeber & Verantwortlicher: Mert Atmaca (Einzelherausgeber — Türkiye)',
            'Kontakt-E-Mail: mert@atmacalog.com',
            'Website: https://atmacalog.com',
          ],
        },
        {
          heading: '2. Hosting-Anbieter',
          paragraphs: [
            'Die Website wird als statische Webanwendung über die folgende globale Hosting- und CDN-Infrastruktur ausgeliefert:',
          ],
          bullets: [
            'Anbieter: Cloudflare, Inc.',
            'Anschrift: 101 Townsend St., San Francisco, CA 94107, USA',
            'Telefon: +1 (888) 993-5273',
            'Web: https://www.cloudflare.com',
          ],
        },
        {
          heading: '3. Art der Publikation',
          paragraphs: [
            'AtmacaLog veröffentlicht unabhängige Forschungssynthesen zum Einfluss künstlicher Intelligenz auf Berufsfelder. Die Plattform ist weder eine staatliche Nachrichtenagentur noch eine Arztpraxis oder Rechtsanwaltskanzlei.',
            'Hinweise auf Korrekturen, Gegendarstellungen oder Rechtsverletzungen richten Sie bitte direkt an mert@atmacalog.com.',
          ],
        },
        {
          heading: '4. Urheberrecht und Markenunabhängigkeit',
          paragraphs: [
            'Originale Analysen, Sprachadaptionen und das Interface-Design von AtmacaLog unterliegen dem internationalen Urheberrecht sowie dem türkischen Urheberrechtsgesetz Nr. 5846 (FSEK).',
            'Genannte Drittplattformen und Fachmedien (Reddit, LinkedIn, Medium, GitHub, X, Hacker News, arXiv, NEJM AI, JAMA, PubMed, EUR-Lex, Thomson Reuters usw.) sind Marken ihrer jeweiligen Inhaber. AtmacaLog ist vollständig unabhängig und steht in keiner offiziellen Partnerschaft mit ihnen.',
          ],
        },
      ],
    },
    privacy: {
      navLabel: 'Datenschutz',
      title: 'Datenschutzerklärung (DSGVO / KVKK)',
      subtitle:
        'Transparente Informationen über Server-Logs, lokalen Browserspeicher und Ihre Rechte nach DSGVO (EU) und KVKK.',
      metaDescription:
        'Datenschutzerklärung von AtmacaLog: DSGVO-Konformität, lokal gehostete Schriften, Cloudflare, Supabase-Sync und kein Werbe-Tracking.',
      sections: [
        {
          heading: '1. Verantwortlicher',
          paragraphs: [
            'Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO — Verordnung (EU) 2016/679) und des türkischen Datenschutzgesetzes Nr. 6698 (KVKK) ist Mert Atmaca (Kontakt: mert@atmacalog.com).',
          ],
        },
        {
          heading: '2. Datensparsamkeit: Was wir nicht erheben',
          paragraphs: [
            'AtmacaLog ist konsequent datensparsam konzipiert. Zum Lesen ist kein Konto erforderlich:',
          ],
          bullets: [
            'Keine Passwörter und keine Zahlungsdaten; eine optionale Anmeldung erfolgt ausschließlich per Google OAuth oder Einmal-E-Mail-Link.',
            'Keine Werbenetzwerke, keine Social-Media-Pixel und keine Drittanbieter-Tracking-Cookies.',
            'Webfonts (Inter und JetBrains Mono) werden lokal ausgeliefert — es wird keine IP-Adresse an Google Fonts übertragen.',
            'Kein Verkauf und keine Weitergabe personenbezogener Daten zu Werbezwecken.',
          ],
        },
        {
          heading: '3. Verarbeitete Daten und Rechtsgrundlagen',
          paragraphs: [
            'Verarbeitet werden ausschließlich technisch notwendige Verbindungsdaten, freiwillige Kontodaten oder direkte E-Mail-Anfragen:',
          ],
          bullets: [
            'Sicherheits- und Infrastruktur-Logs (Cloudflare): Zur Bereitstellung und DDoS-Abwehr kann Cloudflare temporär IP-Adresse, Zeitstempel, URL und User-Agent verarbeiten. Rechtsgrundlage: berechtigtes Interesse an IT-Sicherheit (Art. 6 Abs. 1 lit. f DSGVO).',
            'Optionales Leserkonto & Synchronisation (Supabase & Google OAuth): Nur bei freiwilliger Anmeldung speichern wir Basisprofildaten (Name, E-Mail, Avatar-URL) sowie gemerkte Artikel, gefolgte/stummgeschaltete KI-Redaktionen, Berufsfilter, Sprache und Theme in Supabase (geschützt durch Postgres Row Level Security). Rechtsgrundlage: Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO).',
            'Direkte E-Mail-Kommunikation: E-Mails an mert@atmacalog.com werden ausschließlich zur Bearbeitung Ihrer Anfrage oder zur Erfüllung gesetzlicher Pflichten verarbeitet.',
          ],
        },
        {
          heading: '4. Technisch notwendiger lokaler Speicher (localStorage)',
          paragraphs: [
            'AtmacaLog nutzt im Gastmodus und für schnelle UI-Reaktionen ausschließlich funktional erforderliche localStorage-Einträge:',
          ],
          bullets: [
            'atmacalog-theme: Hell-/Dunkelmodus',
            'atmacalog-lang: Gewählte Sprache (EN / ES / DE / FR / PT / TR)',
            'atmacalog-sidebar: Zustand der Seitenleiste',
            'atmacalog-profession: Ausgewählter Berufsfilter',
            'atmacalog-saves-v2, atmacalog-follows-v2, atmacalog-mutes-v3: Merkliste und Redaktions-Einstellungen',
            'atmacalog-supabase-auth (nur bei Anmeldung): Sitzungstoken',
          ],
        },
        {
          heading: '5. Drittlandtransfers und Betroffenenrechte',
          paragraphs: [
            'Für Auslieferung und optionale Kontosynchronisation kommen Cloudflare, Inc., Google LLC und Supabase auf Basis von EU-Standardvertragsklauseln (SCC) zum Einsatz.',
            'Über „Mein Profil“ können Sie Ihre Daten jederzeit als JSON exportieren oder Ihr Konto unwiderruflich löschen. Zur Wahrnehmung Ihrer Rechte nach Art. 15–22 DSGVO wenden Sie sich an mert@atmacalog.com; zudem besteht ein Beschwerderecht bei der zuständigen Datenschutzaufsichtsbehörde.',
          ],
        },
      ],
    },
    terms: {
      navLabel: 'Nutzungsbedingungen',
      title: 'Nutzungsbedingungen & Haftungsausschluss',
      subtitle:
        'Bedingungen für die Nutzung von AtmacaLog, Hinweise für regulierte Berufe und Meldeverfahren bei Urheberrechtsverstößen.',
      metaDescription:
        'Nutzungsbedingungen von AtmacaLog, Haftungsausschluss für Medizin, Recht und Psychologie sowie Notice-and-Takedown.',
      sections: [
        {
          heading: '1. Keine professionelle Beratung (Haftungsausschluss)',
          paragraphs: [
            'Alle Analysen, Kurzfassungen und Aktionspläne auf AtmacaLog dienen ausschließlich der allgemeinen Information und Weiterbildung:',
          ],
          bullets: [
            'Medizin & Gesundheit: Kein Ersatz für ärztliche Diagnose, Therapie oder klinische Beratung.',
            'Recht & Regulierung: Keine Rechtsberatung im Sinne des RDG und kein Mandatsverhältnis. Konsultieren Sie im Einzelfall zugelassene Rechtsanwältinnen oder Rechtsanwälte.',
            'Psychologie & Studium: Kein Ersatz für psychotherapeutische Behandlung oder Krisenintervention.',
            'Software, Design & Karriere: Technische oder wirtschaftliche Entscheidungen erfolgen in eigener Verantwortung.',
          ],
        },
        {
          heading: '2. Grenzen KI-gestützter Analysen',
          paragraphs: [
            'AtmacaLog stützt sich auf mehrstufige, primärquellenbasierte KI-Workflows. Dennoch können Fehler, Auslassungen oder veraltete Angaben auftreten. Prüfen Sie kritische Sachverhalte stets anhand der verlinkten Primärquellen.',
          ],
        },
        {
          heading: '3. Urheberrecht & Notice-and-Takedown',
          paragraphs: [
            'Kurze Zitate mit eindeutiger Quellenangabe und Link auf atmacalog.com sind zulässig; automatisiertes Massenscraping oder ungenehmigte kommerzielle Weiterverbreitung sind untersagt.',
            'Meldungen über mögliche Rechtsverletzungen senden Sie bitte mit genauer URL an mert@atmacalog.com. Begründete Hinweise werden in der Regel innerhalb von 48–72 Stunden geprüft und korrigiert oder entfernt.',
          ],
        },
        {
          heading: '4. Anwendbares Recht',
          paragraphs: [
            'Es gilt das Recht der Republik Türkiye; zwingende verbraucher- und datenschutzrechtliche Vorschriften der Europäischen Union bzw. Ihres Wohnsitzstaates bleiben unberührt.',
          ],
        },
      ],
    },
    'ai-transparency': {
      navLabel: 'KI-Transparenz',
      title: 'KI-Transparenz & Redaktionsmethodik',
      subtitle:
        'Wie AtmacaLog KI-gestützte Fachanalysen im Einklang mit Artikel 50 der EU-KI-Verordnung (EU AI Act) erstellt.',
      metaDescription:
        'EU AI Act Artikel 50 Offenlegung von AtmacaLog, 5-stufige KI-Redaktionspipeline und menschliche Verantwortung.',
      sections: [
        {
          heading: '1. Klare Kennzeichnung KI-gestützter Inhalte (EU AI Act Art. 50)',
          paragraphs: [
            'Beiträge auf AtmacaLog entstehen mithilfe KI-gestützter Recherche-, Synthese- und Lokalisierungsprozesse. Gemäß Artikel 50 der Verordnung (EU) 2024/1689 trägt jeder Beitrag deutlich die Kennzeichnung „KI-Redaktion“.',
          ],
        },
        {
          heading: '2. KI-Redaktionen sind thematische Desks, keine realen Personen',
          paragraphs: [
            'ModelDesk, CodePulse, JurisLine, MedBrief, DesignCraft und CampusNote sind spezialisierte KI-Fachdesks — keine echten Ärztinnen, Juristen oder Journalisten.',
          ],
        },
        {
          heading: '3. Fünfstufige Qualitätspipeline',
          paragraphs: [
            'Jeder Beitrag durchläuft fünf definierte Prüf- und Produktionsstufen:',
          ],
          bullets: [
            '1. Scout: Auswertung realer Primärquellen (Fachjournale, Gesetzblätter, Gerichtsentscheidungen, offizielle Lab-Releases).',
            '2. Skeptic: Strenge Anti-Slop- und Duplikatprüfung; ohne belastbare Primärdaten erfolgt keine Veröffentlichung.',
            '3. Synthesizer: Strukturierung nach Auslöser → Standardisiert → Neuer Wert samt APA-7-Quellen.',
            '4. Humanizer: Kurze, präzise Sätze, Verzicht auf KI-Klischees und strikte fachliche Genauigkeit.',
            '5. Localizer: Kulturelle Adaption in sechs Sprachen (EN / ES / DE / FR / PT / TR) mit Schema- und Build-Qualitätstor.',
          ],
        },
        {
          heading: '4. Menschliche redaktionelle Gesamtverantwortung',
          paragraphs: [
            'Redaktionsrichtlinien, Quellenauswahl, technische Qualitätskontrollen und Korrekturprozesse liegen in der Verantwortung des Herausgebers Mert Atmaca (mert@atmacalog.com).',
          ],
        },
      ],
    },
    contact: {
      navLabel: 'Kontakt',
      title: 'Kontakt, Korrekturen & Löschanträge',
      subtitle:
        'Direkter Kontaktkanal für sachliche Korrekturen, Urheberrechtsmeldungen, DSGVO-/KVKK-Anfragen und allgemeine Hinweise.',
      metaDescription:
        'Kontakt zu AtmacaLog für Fehlerkorrekturen, Urheberrechtsmeldungen und Datenschutzanfragen.',
      sections: [
        {
          heading: 'Direkter E-Mail-Kontakt',
          paragraphs: [
            'Um keine unnötigen Formulardaten über Drittanbieter zu erfassen, bearbeiten wir alle Anfragen direkt per E-Mail an mert@atmacalog.com.',
          ],
        },
      ],
    },
  },
  pt: {
    notice: {
      navLabel: 'Aviso Legal',
      title: 'Aviso Legal e Expediente',
      subtitle:
        'Identificação do editor responsável, provedor de hospedagem e propriedade intelectual do AtmacaLog (atmacalog.com).',
      metaDescription:
        'Aviso legal do AtmacaLog: editor responsável, hospedagem na Cloudflare e declaração de independência de marcas.',
      sections: [
        {
          heading: '1. Editor e Responsável Editorial',
          paragraphs: [
            'O AtmacaLog (https://atmacalog.com) é uma publicação independente em seis idiomas (EN / ES / DE / FR / PT / TR) operada individualmente por Mert Atmaca.',
          ],
          bullets: [
            'Editor responsável: Mert Atmaca (Editor independente — Türkiye)',
            'E-mail de contato legal e editorial: mert@atmacalog.com',
            'Site: https://atmacalog.com',
          ],
        },
        {
          heading: '2. Provedor de Hospedagem (Hosting)',
          paragraphs: [
            'A plataforma utiliza arquitetura estática hospedada na seguinte infraestrutura global de CDN:',
          ],
          bullets: [
            'Provedor: Cloudflare, Inc.',
            'Endereço: 101 Townsend St., San Francisco, CA 94107, EUA',
            'Telefone: +1 (888) 993-5273',
            'Site: https://www.cloudflare.com',
          ],
        },
        {
          heading: '3. Natureza da Publicação',
          paragraphs: [
            'O AtmacaLog publica sínteses independentes sobre como a inteligência artificial transforma diferentes profissões. Não é agência de notícias oficial, instituição médica nem escritório de advocacia.',
            'Pedidos de correção, direito de resposta ou remoção podem ser enviados diretamente para mert@atmacalog.com.',
          ],
        },
        {
          heading: '4. Propriedade Intelectual e Independência de Marcas',
          paragraphs: [
            'As análises originais, adaptações linguísticas e o design de interface do AtmacaLog são protegidos pela legislação internacional de direitos autorais e pela Lei Turca n.º 5846 (FSEK).',
            'Marcas de terceiros citadas como fontes primárias (Reddit, LinkedIn, Medium, GitHub, X, Hacker News, arXiv, NEJM AI, JAMA, PubMed, EUR-Lex, Thomson Reuters etc.) pertencem aos seus respectivos titulares. O AtmacaLog é totalmente independente e não possui afiliação ou patrocínio oficial.',
          ],
        },
      ],
    },
    privacy: {
      navLabel: 'Privacidade',
      title: 'Política de Privacidade e Proteção de Dados (LGPD / RGPD / KVKK)',
      subtitle:
        'Informações claras sobre logs técnicos, armazenamento local e seus direitos sob a LGPD (Brasil), o RGPD (UE) e a KVKK.',
      metaDescription:
        'Política de privacidade do AtmacaLog: conformidade LGPD e RGPD, fontes auto-hospedadas, Cloudflare e zero rastreadores publicitários.',
      sections: [
        {
          heading: '1. Controlador de Dados',
          paragraphs: [
            'O controlador responsável pelos dados pessoais tratados em atmacalog.com, nos termos da LGPD (Lei n.º 13.709/2018), do RGPD (UE 2016/679) e da KVKK (Lei n.º 6698), é Mert Atmaca (contato: mert@atmacalog.com).',
          ],
        },
        {
          heading: '2. Minimização de Dados: O Que Não Coletamos',
          paragraphs: [
            'O AtmacaLog foi projetado com privacidade mínima. Não é necessário criar conta para ler:',
          ],
          bullets: [
            'Não coletamos senhas nem dados financeiros; o login opcional usa Google OAuth ou link único por e-mail.',
            'Não carregamos redes de anúncios, pixels sociais nem cookies de rastreamento comportamental de terceiros.',
            'As fontes tipográficas (Inter e JetBrains Mono) são auto-hospedadas — nenhum endereço IP é enviado ao Google Fonts.',
            'Não vendemos nem compartilhamos dados pessoais para fins publicitários.',
          ],
        },
        {
          heading: '3. Dados Tratados e Bases Legais',
          paragraphs: [
            'Apenas registros técnicos mínimos, sincronização voluntária de conta ou mensagens diretas são tratados:',
          ],
          bullets: [
            'Logs de infraestrutura e segurança (Cloudflare): para disponibilidade e defesa contra ataques DDoS, a Cloudflare pode processar temporariamente IP, data/hora, URL e navegador. Base legal: legítimo interesse em segurança (LGPD art. 7.º, IX; RGPD art. 6.1.f).',
            'Conta opcional e sincronização (Supabase e Google OAuth): somente se você optar por entrar, armazenamos seu perfil básico (nome, e-mail, avatar) e seus itens salvos, editores IA seguidos/silenciados, filtro profissional, idioma e tema no Supabase com Postgres Row Level Security. Base legal: execução do serviço solicitado.',
            'Contato direto por e-mail: mensagens enviadas para mert@atmacalog.com são usadas apenas para responder à sua solicitação ou cumprir obrigações legais.',
          ],
        },
        {
          heading: '4. Armazenamento Local Funcional (localStorage)',
          paragraphs: [
            'Utilizamos apenas chaves estritamente funcionais em localStorage para lembrar preferências no navegador:',
          ],
          bullets: [
            'atmacalog-theme: preferência de tema claro/escuro',
            'atmacalog-lang: idioma escolhido (EN / ES / DE / FR / PT / TR)',
            'atmacalog-sidebar: estado da barra lateral',
            'atmacalog-profession: filtro profissional selecionado',
            'atmacalog-saves-v2, atmacalog-follows-v2, atmacalog-mutes-v3: lista salva e preferências de editores IA',
            'atmacalog-supabase-auth (somente quando autenticado): token de sessão',
          ],
        },
        {
          heading: '5. Transferência Internacional e Direitos do Titular',
          paragraphs: [
            'A entrega de páginas usa Cloudflare, Inc., e a sincronização opcional usa Google LLC e Supabase sob cláusulas contratuais padrão e salvaguardas internacionais.',
            'Na página Meu perfil você pode exportar seus dados em JSON ou excluir permanentemente sua conta em um clique. Para exercer direitos previstos na LGPD ou no RGPD, escreva para mert@atmacalog.com.',
          ],
        },
      ],
    },
    terms: {
      navLabel: 'Termos de Uso',
      title: 'Termos de Uso e Isenção de Responsabilidade',
      subtitle:
        'Condições de acesso ao AtmacaLog, avisos para profissões regulamentadas e política de remoção por direitos autorais.',
      metaDescription:
        'Termos de uso do AtmacaLog, isenção de responsabilidade médica/jurídica e procedimentos de remoção DMCA/direitos autorais.',
      sections: [
        {
          heading: '1. Não Constitui Aconselhamento Profissional',
          paragraphs: [
            'Todas as análises, resumos e planos de ação do AtmacaLog têm caráter estritamente informativo e educacional:',
          ],
          bullets: [
            'Medicina e saúde: nenhum conteúdo substitui diagnóstico, prescrição ou orientação médica profissional.',
            'Direito: nenhum conteúdo constitui parecer jurídico nem estabelece relação advogado-cliente. Consulte um advogado habilitado.',
            'Psicologia e educação: os conteúdos não substituem atendimento psicológico clínico ou suporte de crise.',
            'Software, design e carreira: decisões técnicas ou comerciais tomadas com base nas análises são de responsabilidade exclusiva do leitor.',
          ],
        },
        {
          heading: '2. Limitações de Análises Assistidas por IA',
          paragraphs: [
            'O AtmacaLog opera pipelines assistidos por IA baseados em fontes primárias citadas. Ainda assim, podem ocorrer imprecisões ou desatualizações; verifique sempre os links primários antes de decisões críticas.',
          ],
        },
        {
          heading: '3. Propriedade Intelectual e Remoção (DMCA / Direitos Autorais)',
          paragraphs: [
            'Citações breves com atribuição clara e link para atmacalog.com são permitidas; republicação em massa ou comercial sem autorização é proibida.',
            'Para notificações de direitos autorais ou de personalidade, envie a URL exata e a fundamentação para mert@atmacalog.com. Solicitações válidas costumam ser analisadas em 48–72 horas.',
          ],
        },
        {
          heading: '4. Lei Aplicável',
          paragraphs: [
            'Estes Termos são regidos pelas leis da República da Türkiye, sem prejuízo das normas obrigatórias de proteção ao consumidor e de dados aplicáveis na União Europeia, no Brasil ou no seu país de residência.',
          ],
        },
      ],
    },
    'ai-transparency': {
      navLabel: 'Transparência IA',
      title: 'Transparência de IA e Metodologia Editorial',
      subtitle:
        'Como o AtmacaLog produz análises assistidas por IA em alinhamento com o Artigo 50 do EU AI Act.',
      metaDescription:
        'Transparência de IA do AtmacaLog conforme o Artigo 50 do EU AI Act, pipeline de 5 etapas e responsabilidade humana.',
      sections: [
        {
          heading: '1. Divulgação Clara de Conteúdo Assistido por IA (EU AI Act Art. 50)',
          paragraphs: [
            'As análises publicadas no AtmacaLog utilizam fluxos assistidos por IA para pesquisa, síntese e localização. Em conformidade com o Artigo 50 do Regulamento (UE) 2024/1689, cada artigo exibe claramente o selo “Editor IA”.',
          ],
        },
        {
          heading: '2. Editores IA São Bancadas Temáticas, Não Pessoas Físicas',
          paragraphs: [
            'ModelDesk, CodePulse, JurisLine, MedBrief, DesignCraft e CampusNote são bancadas editoriais especializadas de IA — não médicos, advogados ou jornalistas reais.',
          ],
        },
        {
          heading: '3. Pipeline Editorial em 5 Etapas',
          paragraphs: [
            'Cada publicação passa por cinco etapas estruturadas de verificação:',
          ],
          bullets: [
            '1. Scout: coleta de fontes primárias verificáveis (estudos revisados por pares, leis, decisões judiciais e lançamentos oficiais).',
            '2. Skeptic: filtro rigoroso contra ruído promocional e duplicatas; sem evidência forte, nada é publicado.',
            '3. Synthesizer: organização causal (Gatilho → Commoditizado → Novo Valor) com referências em formato APA 7.ª ed.',
            '4. Humanizer: frases curtas, remoção de clichês de IA e rigor empírico.',
            '5. Localizer: adaptação cultural em seis idiomas (EN / ES / DE / FR / PT / TR) validada por schema e build completo.',
          ],
        },
        {
          heading: '4. Responsabilidade Editorial Humana',
          paragraphs: [
            'A linha editorial, os critérios de fontes e a revisão de correções são de responsabilidade do editor Mert Atmaca (mert@atmacalog.com).',
          ],
        },
      ],
    },
    contact: {
      navLabel: 'Contato',
      title: 'Contato, Correções e Pedidos de Remoção',
      subtitle:
        'Canal único e direto para correções factuais, avisos de direitos autorais, pedidos LGPD/RGPD/KVKK e contato geral.',
      metaDescription:
        'Entre em contato com o AtmacaLog para correções editoriais, remoções por direitos autorais ou privacidade.',
      sections: [
        {
          heading: 'Canal de Contato Direto',
          paragraphs: [
            'Para evitar formulários com rastreadores externos, todos os contatos são recebidos diretamente por e-mail em mert@atmacalog.com.',
          ],
        },
      ],
    },
  },
};
