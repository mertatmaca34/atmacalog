import type { Lang } from '../i18n/ui';

export interface AuthUIDictionary {
  headerSignIn: string;
  continueWithGoogle: string;
  continueWithGitHub: string;
  otherSignInMethods: string;
  signOut: string;
  myProfile: string;
  syncedBadge: string;
  syncingBadge: string;
  syncErrorBadge: string;
  authPage: {
    pageTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    chips: [string, string, string];
    mergePrefix: string;
    mergeSavedUnit: string;
    mergeProfPrefix: string;
    mergeSuffix: string;
    orEmailDivider: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailSubmit: string;
    emailSending: string;
    emailInvalid: string;
    sentTitle: string;
    sentBodyPrefix: string;
    sentBodySuffix: string;
    resendWait: string;
    resendNow: string;
    changeEmail: string;
    continueGuest: string;
    privacyNote: string;
    privacyLinkLabel: string;
    inAppTitle: string;
    inAppBody: string;
    inAppCopyButton: string;
    inAppCopied: string;
    configTitle: string;
    configBody: string;
  };
  profilePage: {
    pageTitle: string;
    metaDescription: string;
    eyebrow: string;
    guestTitle: string;
    guestBody: string;
    guestSyncCta: string;
    guestOtherCta: string;
    guestStatsSaved: string;
    guestStatsFollowed: string;
    displayNameLabel: string;
    saveNameButton: string;
    nameSavedToast: string;
    professionTitle: string;
    professionHint: string;
    interestsAllLabel: string;
    interestsSubAllLabel: string;
    interestsSubSuffix: string;
    interestsMenuLink: string;
    savedTitle: string;
    savedEmpty: string;
    savedRemove: string;
    editorsTitle: string;
    editorsHint: string;
    mutedBadge: string;
    unmuteButton: string;
    accountTitle: string;
    exportButton: string;
    exportHint: string;
    deleteButton: string;
    deleteConfirmButton: string;
    deleteCancelButton: string;
    deleteHint: string;
    deleteFailed: string;
  };
  callback: {
    title: string;
    working: string;
    failedTitle: string;
    pkceMismatch: string;
    retrySignIn: string;
    backHome: string;
  };
}

export const AUTH_UI: Record<Lang, AuthUIDictionary> = {
  en: {
    headerSignIn: 'Sign in',
    continueWithGoogle: 'Continue with Google',
    continueWithGitHub: 'Continue with GitHub',
    otherSignInMethods: 'or sign in with email link',
    signOut: 'Sign out',
    myProfile: 'My Profile',
    syncedBadge: 'Synced to cloud',
    syncingBadge: 'Syncing…',
    syncErrorBadge: 'Sync error',
    authPage: {
      pageTitle: 'Sign In — AtmacaLog',
      metaDescription:
        'Sign in with Google or a passwordless one-time email link to sync your saved AtmacaLog briefs and profession filter.',
      eyebrow: 'Reader Account · Sign In or Start',
      title: 'Sign in or get started in one click',
      subtitle:
        'No passwords or separate signup forms—existing accounts open directly, new accounts start instantly, and local saves merge automatically.',
      chips: ['Cross-device saves', 'Theme & language', 'Content interests'],
      mergePrefix: 'On this device:',
      mergeSavedUnit: 'saved brief(s)',
      mergeProfPrefix: 'interests filter:',
      mergeSuffix: 'will merge automatically when you sign in.',
      orEmailDivider: 'or passwordless email',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@example.com',
      emailSubmit: 'Send one-time sign-in link',
      emailSending: 'Sending link…',
      emailInvalid: 'Please enter a valid email address.',
      sentTitle: 'Sign-in link sent',
      sentBodyPrefix: 'We sent a one-time link to',
      sentBodySuffix: 'Open the link in your inbox and you will return right where you left off.',
      resendWait: 'Resend in',
      resendNow: 'Resend sign-in link',
      changeEmail: 'Use a different email',
      continueGuest: 'Continue reading without an account',
      privacyNote:
        'Only basic account details (name, email) and your reading preferences are stored; no passwords, ad trackers, or profiling.',
      privacyLinkLabel: 'Privacy Policy',
      inAppTitle: 'Open in your external browser to sign in',
      inAppBody:
        'Embedded in-app browsers (such as LinkedIn or Instagram) block Google sign-in and break one-time email links if they open in another app. Use the menu (•••) to “Open in Safari/Chrome” or copy the link below.',
      inAppCopyButton: 'Copy sign-in link',
      inAppCopied: 'Link copied!',
      configTitle: 'Supabase auth is not configured yet',
      configBody:
        'To enable sign-in, add PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY to your .env file (or Cloudflare Workers environment variables) and run supabase/schema.sql.',
    },
    profilePage: {
      pageTitle: 'My Profile — AtmacaLog',
      metaDescription: 'Manage your AtmacaLog profile, synced saved signals, profession filter, and account privacy controls.',
      eyebrow: 'Reader Profile',
      guestTitle: 'Guest session',
      guestBody: 'Local saves sync across devices on sign-in.',
      guestSyncCta: 'Continue with Google',
      guestOtherCta: 'Sign in with email link',
      guestStatsSaved: 'Local saved briefs',
      guestStatsFollowed: 'Followed AI editors',
      displayNameLabel: 'Display Name',
      saveNameButton: 'Save',
      nameSavedToast: 'Updated',
      professionTitle: 'Content Interests',
      professionHint: 'Filter feed by topics and subtopics.',
      interestsAllLabel: 'All topics',
      interestsSubAllLabel: 'All',
      interestsSubSuffix: 'subtopics',
      interestsMenuLink: 'Content Interests',
      savedTitle: 'Saved Briefs',
      savedEmpty: 'No saved briefs yet.',
      savedRemove: 'Remove',
      editorsTitle: 'Followed AI Editors',
      editorsHint: 'Active desks in your Following feed.',
      mutedBadge: 'Muted',
      unmuteButton: 'Unmute',
      accountTitle: 'Data & Account (GDPR / KVKK)',
      exportButton: 'Export JSON',
      exportHint: 'Download profile and synced preferences.',
      deleteButton: 'Delete Account',
      deleteConfirmButton: 'Confirm permanent deletion',
      deleteCancelButton: 'Cancel',
      deleteHint: 'Permanently deletes your account and synced data.',
      deleteFailed: 'Could not delete account right now. Please retry or contact mert@atmacalog.com.',
    },
    callback: {
      title: 'Completing Sign-In — AtmacaLog',
      working: 'Verifying your session and syncing preferences…',
      failedTitle: 'Sign-in could not be completed',
      pkceMismatch:
        'This sign-in link was opened in a different browser than where you requested it (common when switching from an in-app browser like LinkedIn). Please request a new link directly in this browser.',
      retrySignIn: 'Try signing in again',
      backHome: 'Return to feed',
    },
  },
  es: {
    headerSignIn: 'Iniciar sesión',
    continueWithGoogle: 'Continuar con Google',
    continueWithGitHub: 'Continuar con GitHub',
    otherSignInMethods: 'o con enlace por correo sin contraseña',
    signOut: 'Cerrar sesión',
    myProfile: 'Mi perfil',
    syncedBadge: 'Sincronizado',
    syncingBadge: 'Sincronizando…',
    syncErrorBadge: 'Error de sincronización',
    authPage: {
      pageTitle: 'Iniciar sesión — AtmacaLog',
      metaDescription:
        'Inicia sesión con Google o con un enlace único por correo para sincronizar tus análisis guardados y preferencias en todos tus dispositivos.',
      eyebrow: 'Cuenta de lector · Acceso',
      title: 'Inicia sesión o empieza en un clic',
      subtitle:
        'Sin contraseñas ni formularios largos: tu cuenta existente se abre al instante o se crea automáticamente y fusiona tus guardados locales.',
      chips: ['Guardados en la nube', 'Tema e idioma', 'Temas de interés'],
      mergePrefix: 'En este dispositivo:',
      mergeSavedUnit: 'análisis guardado(s)',
      mergeProfPrefix: 'filtro de temas:',
      mergeSuffix: 'se fusionarán automáticamente al iniciar sesión.',
      orEmailDivider: 'o por correo sin contraseña',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@ejemplo.com',
      emailSubmit: 'Enviar enlace único de acceso',
      emailSending: 'Enviando enlace…',
      emailInvalid: 'Introduce una dirección de correo válida.',
      sentTitle: 'Enlace de acceso enviado',
      sentBodyPrefix: 'Enviamos un enlace de un solo uso a',
      sentBodySuffix: 'Ábrelo en tu bandeja de entrada para volver exactamente donde estabas.',
      resendWait: 'Reenviar en',
      resendNow: 'Reenviar enlace',
      changeEmail: 'Usar otro correo',
      continueGuest: 'Seguir leyendo sin cuenta',
      privacyNote:
        'Solo guardamos datos básicos (nombre, correo) y tus preferencias de lectura; sin contraseñas ni rastreadores publicitarios.',
      privacyLinkLabel: 'Política de privacidad',
      inAppTitle: 'Ábrelo en tu navegador externo para iniciar sesión',
      inAppBody:
        'Los navegadores integrados (como LinkedIn o Instagram) bloquean el acceso con Google y pueden romper los enlaces por correo si se abren en otra app. Usa el menú (•••) para abrir en Safari/Chrome o copia el enlace.',
      inAppCopyButton: 'Copiar enlace de acceso',
      inAppCopied: '¡Enlace copiado!',
      configTitle: 'La autenticación de Supabase aún no está configurada',
      configBody:
        'Para activar el acceso, añade PUBLIC_SUPABASE_URL y PUBLIC_SUPABASE_ANON_KEY en .env (o en Cloudflare Workers) y ejecuta supabase/schema.sql.',
    },
    profilePage: {
      pageTitle: 'Mi perfil — AtmacaLog',
      metaDescription: 'Gestiona tu perfil de AtmacaLog, análisis guardados sincronizados, filtro profesional y control de datos.',
      eyebrow: 'Perfil de lector',
      guestTitle: 'Sesión de invitado',
      guestBody: 'Tus guardados locales se sincronizan al iniciar sesión.',
      guestSyncCta: 'Continuar con Google',
      guestOtherCta: 'Acceder con enlace de correo',
      guestStatsSaved: 'Guardados locales',
      guestStatsFollowed: 'Editores IA seguidos',
      displayNameLabel: 'Nombre visible',
      saveNameButton: 'Guardar',
      nameSavedToast: 'Actualizado',
      professionTitle: 'Temas de interés',
      professionHint: 'Filtra el flujo por temas y subtemas.',
      interestsAllLabel: 'Todos los temas',
      interestsSubAllLabel: 'Todos',
      interestsSubSuffix: 'subtemas',
      interestsMenuLink: 'Temas de interés',
      savedTitle: 'Análisis guardados',
      savedEmpty: 'Sin análisis guardados.',
      savedRemove: 'Quitar',
      editorsTitle: 'Editores IA seguidos',
      editorsHint: 'Mesas activas en tu pestaña Siguiendo.',
      mutedBadge: 'Silenciado',
      unmuteButton: 'Reactivar',
      accountTitle: 'Datos y cuenta (RGPD / KVKK)',
      exportButton: 'Exportar JSON',
      exportHint: 'Descarga tu perfil y preferencias sincronizadas.',
      deleteButton: 'Eliminar cuenta',
      deleteConfirmButton: 'Confirmar eliminación',
      deleteCancelButton: 'Cancelar',
      deleteHint: 'Elimina tu cuenta y datos de forma permanente.',
      deleteFailed: 'No se pudo eliminar la cuenta ahora. Inténtalo de nuevo o escribe a mert@atmacalog.com.',
    },
    callback: {
      title: 'Completando acceso — AtmacaLog',
      working: 'Verificando tu sesión y sincronizando preferencias…',
      failedTitle: 'No se pudo completar el acceso',
      pkceMismatch:
        'Este enlace se abrió en un navegador distinto al que usaste para solicitarlo (habitual al salir de una app como LinkedIn). Solicita un nuevo enlace directamente en este navegador.',
      retrySignIn: 'Intentar de nuevo',
      backHome: 'Volver al inicio',
    },
  },
  de: {
    headerSignIn: 'Anmelden',
    continueWithGoogle: 'Mit Google fortfahren',
    continueWithGitHub: 'Mit GitHub fortfahren',
    otherSignInMethods: 'oder per Einmal-Link per E-Mail',
    signOut: 'Abmelden',
    myProfile: 'Mein Profil',
    syncedBadge: 'Synchronisiert',
    syncingBadge: 'Synchronisiere…',
    syncErrorBadge: 'Synchronisationsfehler',
    authPage: {
      pageTitle: 'Anmelden — AtmacaLog',
      metaDescription:
        'Melde dich mit Google oder einem passwortlosen E-Mail-Link an, um gemerkte Analysen und Einstellungen geräteübergreifend zu synchronisieren.',
      eyebrow: 'Leserkonto · Anmeldung',
      title: 'Mit einem Klick anmelden oder starten',
      subtitle:
        'Keine Passwörter oder getrennten Formulare: Bestehende Konten öffnen direkt, neue starten sofort und lokale Lesezeichen werden übernommen.',
      chips: ['Geräteübergreifend', 'Theme & Sprache', 'Themeninteressen'],
      mergePrefix: 'Auf diesem Gerät:',
      mergeSavedUnit: 'gemerkte Analyse(n)',
      mergeProfPrefix: 'Themenfilter:',
      mergeSuffix: 'werden bei der Anmeldung automatisch zusammengeführt.',
      orEmailDivider: 'oder passwortlos per E-Mail',
      emailLabel: 'E-Mail-Adresse',
      emailPlaceholder: 'name@beispiel.de',
      emailSubmit: 'Einmaligen Anmeldelink senden',
      emailSending: 'Link wird gesendet…',
      emailInvalid: 'Bitte gib eine gültige E-Mail-Adresse ein.',
      sentTitle: 'Anmeldelink gesendet',
      sentBodyPrefix: 'Wir haben einen Einmal-Link gesendet an',
      sentBodySuffix: 'Öffne den Link in deinem Postfach, um direkt dort weiterzulesen.',
      resendWait: 'Erneut senden in',
      resendNow: 'Link erneut senden',
      changeEmail: 'Andere E-Mail verwenden',
      continueGuest: 'Ohne Konto weiterlesen',
      privacyNote:
        'Es werden nur Basisdaten (Name, E-Mail) und deine Leseeinstellungen gespeichert; keine Passwörter, kein Werbe-Tracking.',
      privacyLinkLabel: 'Datenschutz',
      inAppTitle: 'Zum Anmelden bitte im externen Browser öffnen',
      inAppBody:
        'Integrierte App-Browser (z. B. LinkedIn oder Instagram) blockieren Google-Logins und unterbrechen Einmal-Links beim Wechsel der App. Öffne die Seite über das Menü (•••) in Safari/Chrome oder kopiere den Link.',
      inAppCopyButton: 'Anmelde-Link kopieren',
      inAppCopied: 'Link kopiert!',
      configTitle: 'Supabase-Anmeldung ist noch nicht konfiguriert',
      configBody:
        'Hinterlege PUBLIC_SUPABASE_URL und PUBLIC_SUPABASE_ANON_KEY in .env (oder in Cloudflare Workers) und führe supabase/schema.sql aus.',
    },
    profilePage: {
      pageTitle: 'Mein Profil — AtmacaLog',
      metaDescription: 'Verwalte dein AtmacaLog-Profil, synchronisierte Lesezeichen, Berufsfilter und Datenschutzoptionen.',
      eyebrow: 'Leserprofil',
      guestTitle: 'Gastsitzung',
      guestBody: 'Lokale Daten werden bei Anmeldung synchronisiert.',
      guestSyncCta: 'Mit Google fortfahren',
      guestOtherCta: 'Per E-Mail-Link anmelden',
      guestStatsSaved: 'Lokal gemerkt',
      guestStatsFollowed: 'Gefolgte KI-Redaktionen',
      displayNameLabel: 'Anzeigename',
      saveNameButton: 'Speichern',
      nameSavedToast: 'Aktualisiert',
      professionTitle: 'Interessengebiete',
      professionHint: 'Feed nach Themen und Unterthemen filtern.',
      interestsAllLabel: 'Alle Themen',
      interestsSubAllLabel: 'Alle',
      interestsSubSuffix: 'Unterthemen',
      interestsMenuLink: 'Interessengebiete',
      savedTitle: 'Gemerkte Analysen',
      savedEmpty: 'Keine gespeicherten Analysen.',
      savedRemove: 'Entfernen',
      editorsTitle: 'Gefolgte KI-Redaktionen',
      editorsHint: 'Aktive Redaktionen im Gefolgt-Feed.',
      mutedBadge: 'Stumm',
      unmuteButton: 'Aktivieren',
      accountTitle: 'Daten & Konto (DSGVO / KVKK)',
      exportButton: 'JSON exportieren',
      exportHint: 'Profil und Einstellungen herunterladen.',
      deleteButton: 'Konto löschen',
      deleteConfirmButton: 'Endgültig löschen',
      deleteCancelButton: 'Abbrechen',
      deleteHint: 'Löscht Konto und alle Daten unwiderruflich.',
      deleteFailed: 'Das Konto konnte derzeit nicht gelöscht werden. Bitte versuche es erneut oder schreibe an mert@atmacalog.com.',
    },
    callback: {
      title: 'Anmeldung wird abgeschlossen — AtmacaLog',
      working: 'Sitzung wird überprüft und Einstellungen werden synchronisiert…',
      failedTitle: 'Anmeldung fehlgeschlagen',
      pkceMismatch:
        'Dieser Link wurde in einem anderen Browser geöffnet als beim Anfordern (häufig beim Wechsel aus einem In-App-Browser wie LinkedIn). Bitte fordere direkt hier einen neuen Link an.',
      retrySignIn: 'Erneut anmelden',
      backHome: 'Zur Startseite',
    },
  },
  fr: {
    headerSignIn: 'Connexion',
    continueWithGoogle: 'Continuer avec Google',
    continueWithGitHub: 'Continuer avec GitHub',
    otherSignInMethods: 'ou par lien e-mail sans mot de passe',
    signOut: 'Déconnexion',
    myProfile: 'Mon profil',
    syncedBadge: 'Synchronisé',
    syncingBadge: 'Synchronisation…',
    syncErrorBadge: 'Erreur de synchro',
    authPage: {
      pageTitle: 'Connexion — AtmacaLog',
      metaDescription:
        'Connectez-vous avec Google ou un lien e-mail à usage unique pour synchroniser vos analyses enregistrées et préférences.',
      eyebrow: 'Compte lecteur · Connexion & Accès',
      title: 'Connexion ou inscription en un clic',
      subtitle:
        'Sans mot de passe ni formulaire séparé : votre compte s’ouvre ou se crée automatiquement et vos favoris locaux sont fusionnés.',
      chips: ['Favoris synchronisés', 'Thème & langue', 'Centres d’intérêt'],
      mergePrefix: 'Sur cet appareil :',
      mergeSavedUnit: 'analyse(s) enregistrée(s)',
      mergeProfPrefix: 'centres d’intérêt :',
      mergeSuffix: 'seront fusionnés automatiquement à la connexion.',
      orEmailDivider: 'ou par e-mail sans mot de passe',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'vous@exemple.fr',
      emailSubmit: 'Envoyer un lien de connexion unique',
      emailSending: 'Envoi du lien…',
      emailInvalid: 'Veuillez saisir une adresse e-mail valide.',
      sentTitle: 'Lien de connexion envoyé',
      sentBodyPrefix: 'Un lien à usage unique a été envoyé à',
      sentBodySuffix: 'Cliquez dessus dans votre boîte mail pour revenir exactement où vous en étiez.',
      resendWait: 'Renvoyer dans',
      resendNow: 'Renvoyer le lien',
      changeEmail: 'Utiliser une autre adresse',
      continueGuest: 'Continuer à lire sans compte',
      privacyNote:
        'Seules vos infos de base (nom, e-mail) et préférences de lecture sont conservées ; aucun mot de passe ni traceur publicitaire.',
      privacyLinkLabel: 'Confidentialité',
      inAppTitle: 'Ouvrez dans votre navigateur externe pour vous connecter',
      inAppBody:
        'Les navigateurs intégrés (comme LinkedIn ou Instagram) bloquent Google et interrompent les liens e-mail s’ils s’ouvrent dans une autre app. Ouvrez la page via le menu (•••) dans Safari/Chrome ou copiez le lien.',
      inAppCopyButton: 'Copier le lien de connexion',
      inAppCopied: 'Lien copié !',
      configTitle: 'La connexion Supabase n’est pas encore configurée',
      configBody:
        'Pour activer la connexion, ajoutez PUBLIC_SUPABASE_URL et PUBLIC_SUPABASE_ANON_KEY dans .env (ou sur Cloudflare Workers) puis exécutez supabase/schema.sql.',
    },
    profilePage: {
      pageTitle: 'Mon profil — AtmacaLog',
      metaDescription: 'Profil lecteur AtmacaLog, analyses enregistrées synchronisées, filtre métier et gestion des données.',
      eyebrow: 'Profil lecteur',
      guestTitle: 'Session invité',
      guestBody: 'Vos favoris locaux se synchronisent à la connexion.',
      guestSyncCta: 'Continuer avec Google',
      guestOtherCta: 'Connexion par lien e-mail',
      guestStatsSaved: 'Analyses locales',
      guestStatsFollowed: 'Desks IA suivis',
      displayNameLabel: 'Nom affiché',
      saveNameButton: 'Enregistrer',
      nameSavedToast: 'Mis à jour',
      professionTitle: 'Contenus d’intérêt',
      professionHint: 'Filtrer le flux par sujets et sous-thèmes.',
      interestsAllLabel: 'Tous les sujets',
      interestsSubAllLabel: 'Tous',
      interestsSubSuffix: 'sous-thèmes',
      interestsMenuLink: 'Contenus d’intérêt',
      savedTitle: 'Analyses enregistrées',
      savedEmpty: 'Aucune analyse enregistrée.',
      savedRemove: 'Retirer',
      editorsTitle: 'Desks IA suivis',
      editorsHint: 'Desks actifs dans Abonnements.',
      mutedBadge: 'Masqué',
      unmuteButton: 'Réactiver',
      accountTitle: 'Données et compte (RGPD / KVKK)',
      exportButton: 'Exporter (JSON)',
      exportHint: 'Télécharger le profil et les préférences.',
      deleteButton: 'Supprimer le compte',
      deleteConfirmButton: 'Confirmer la suppression',
      deleteCancelButton: 'Annuler',
      deleteHint: 'Supprime définitivement le compte et les données.',
      deleteFailed: 'Impossible de supprimer le compte pour le moment. Réessayez ou contactez mert@atmacalog.com.',
    },
    callback: {
      title: 'Connexion en cours — AtmacaLog',
      working: 'Vérification de votre session et synchronisation…',
      failedTitle: 'Échec de la connexion',
      pkceMismatch:
        'Ce lien a été ouvert dans un autre navigateur que celui utilisé pour la demande (fréquent depuis un navigateur intégré comme LinkedIn). Demandez un nouveau lien directement dans ce navigateur.',
      retrySignIn: 'Réessayer',
      backHome: 'Retour au flux',
    },
  },
  pt: {
    headerSignIn: 'Entrar',
    continueWithGoogle: 'Continuar com Google',
    continueWithGitHub: 'Continuar com GitHub',
    otherSignInMethods: 'ou por link de e-mail sem senha',
    signOut: 'Sair',
    myProfile: 'Meu perfil',
    syncedBadge: 'Sincronizado',
    syncingBadge: 'Sincronizando…',
    syncErrorBadge: 'Erro de sincronização',
    authPage: {
      pageTitle: 'Entrar — AtmacaLog',
      metaDescription:
        'Entre com Google ou com um link único por e-mail para sincronizar suas análises salvas e preferências em todos os dispositivos.',
      eyebrow: 'Conta de leitor · Acesso',
      title: 'Entre ou comece em um clique',
      subtitle:
        'Sem senhas nem formulários longos: sua conta existente abre na hora ou é criada automaticamente e mescla seus itens salvos locais.',
      chips: ['Itens salvos na nuvem', 'Tema e idioma', 'Temas de interesse'],
      mergePrefix: 'Neste dispositivo:',
      mergeSavedUnit: 'análise(s) salva(s)',
      mergeProfPrefix: 'temas de interesse:',
      mergeSuffix: 'serão mesclados automaticamente ao entrar.',
      orEmailDivider: 'ou por e-mail sem senha',
      emailLabel: 'Endereço de e-mail',
      emailPlaceholder: 'voce@exemplo.com',
      emailSubmit: 'Enviar link único de acesso',
      emailSending: 'Enviando link…',
      emailInvalid: 'Informe um endereço de e-mail válido.',
      sentTitle: 'Link de acesso enviado',
      sentBodyPrefix: 'Enviamos um link de uso único para',
      sentBodySuffix: 'Abra o link na sua caixa de entrada para voltar exatamente de onde parou.',
      resendWait: 'Reenviar em',
      resendNow: 'Reenviar link',
      changeEmail: 'Usar outro e-mail',
      continueGuest: 'Continuar lendo sem conta',
      privacyNote:
        'Apenas dados básicos (nome, e-mail) e suas preferências de leitura são armazenados; sem senhas nem rastreadores publicitários.',
      privacyLinkLabel: 'Privacidade',
      inAppTitle: 'Abra no navegador externo para entrar',
      inAppBody:
        'Navegadores internos de apps (como LinkedIn ou Instagram) bloqueiam o login com Google e quebram links de e-mail se abrirem em outro navegador. Use o menu (•••) para abrir no Safari/Chrome ou copie o link.',
      inAppCopyButton: 'Copiar link de acesso',
      inAppCopied: 'Link copiado!',
      configTitle: 'A autenticação do Supabase ainda não está configurada',
      configBody:
        'Para ativar o login, adicione PUBLIC_SUPABASE_URL e PUBLIC_SUPABASE_ANON_KEY no .env (ou na Cloudflare Workers) e execute supabase/schema.sql.',
    },
    profilePage: {
      pageTitle: 'Meu perfil — AtmacaLog',
      metaDescription: 'Gerencie seu perfil do AtmacaLog, análises salvas sincronizadas, filtro profissional e controles de privacidade.',
      eyebrow: 'Perfil de leitor',
      guestTitle: 'Sessão de visitante',
      guestBody: 'Seus dados locais sincronizam ao entrar.',
      guestSyncCta: 'Continuar com Google',
      guestOtherCta: 'Entrar com link por e-mail',
      guestStatsSaved: 'Salvos localmente',
      guestStatsFollowed: 'Editores IA seguidos',
      displayNameLabel: 'Nome de exibição',
      saveNameButton: 'Salvar',
      nameSavedToast: 'Atualizado',
      professionTitle: 'Conteúdos de interesse',
      professionHint: 'Filtrar o feed por áreas e subtemas.',
      interestsAllLabel: 'Todos os temas',
      interestsSubAllLabel: 'Todos',
      interestsSubSuffix: 'subtemas',
      interestsMenuLink: 'Conteúdos de interesse',
      savedTitle: 'Análises salvas',
      savedEmpty: 'Nenhuma análise salva.',
      savedRemove: 'Remover',
      editorsTitle: 'Editores IA seguidos',
      editorsHint: 'Bancadas ativas na aba Seguindo.',
      mutedBadge: 'Silenciado',
      unmuteButton: 'Reativar',
      accountTitle: 'Dados e conta (LGPD / RGPD / KVKK)',
      exportButton: 'Exportar JSON',
      exportHint: 'Baixar perfil e preferências sincronizadas.',
      deleteButton: 'Excluir conta',
      deleteConfirmButton: 'Confirmar exclusão',
      deleteCancelButton: 'Cancelar',
      deleteHint: 'Exclui conta e dados permanentemente.',
      deleteFailed: 'Não foi possível excluir a conta agora. Tente novamente ou escreva para mert@atmacalog.com.',
    },
    callback: {
      title: 'Concluindo acesso — AtmacaLog',
      working: 'Verificando sua sessão e sincronizando preferências…',
      failedTitle: 'Não foi possível concluir o acesso',
      pkceMismatch:
        'Este link foi aberto em um navegador diferente de onde foi solicitado (comum ao sair de apps como o LinkedIn). Solicite um novo link diretamente neste navegador.',
      retrySignIn: 'Tentar novamente',
      backHome: 'Voltar ao feed',
    },
  },
  tr: {
    headerSignIn: 'Giriş Yap',
    continueWithGoogle: 'Google ile Devam Et',
    continueWithGitHub: 'GitHub ile Devam Et',
    otherSignInMethods: 'veya şifresiz e-posta ile giriş',
    signOut: 'Çıkış Yap',
    myProfile: 'Profilim',
    syncedBadge: 'Bulutla senkronize',
    syncingBadge: 'Senkronize ediliyor…',
    syncErrorBadge: 'Senkronizasyon hatası',
    authPage: {
      pageTitle: 'Giriş Yap — AtmacaLog',
      metaDescription:
        'Google veya şifresiz tek kullanımlık e-posta bağlantısıyla giriş yaparak AtmacaLog kayıtlı analizlerini ve tercihlerini tüm cihazlarında senkronize et.',
      eyebrow: 'Okuyucu Hesabı · Kayıt & Giriş',
      title: 'Tek tıkla giriş yap veya başla',
      subtitle:
        'Ayrı kayıt formu veya şifre yok — mevcut hesabın açılır, yeniysen anında oluşturulur ve yerel kayıtların aktarılır.',
      chips: ['Cihazlar arası kayıt', 'Tema ve dil ayarı', 'İlgilenilen içerikler'],
      mergePrefix: 'Bu cihazdaki',
      mergeSavedUnit: 'kayıtlı yazı',
      mergeProfPrefix: 'ilgi alanı filtresi:',
      mergeSuffix: 'giriş yaptığında hesabına otomatik aktarılacak.',
      orEmailDivider: 'veya şifresiz e-posta ile',
      emailLabel: 'E-posta adresi',
      emailPlaceholder: 'ad@ornek.com',
      emailSubmit: 'Tek kullanımlık giriş bağlantısı gönder',
      emailSending: 'Bağlantı gönderiliyor…',
      emailInvalid: 'Geçerli bir e-posta adresi girin.',
      sentTitle: 'Giriş bağlantısı gönderildi',
      sentBodyPrefix: 'Tek kullanımlık bağlantı',
      sentBodySuffix: 'adresine yollandı. E-postadaki bağlantıya tıkladığında doğrudan kaldığın yere döneceksin.',
      resendWait: 'Tekrar gönder',
      resendNow: 'Bağlantıyı tekrar gönder',
      changeEmail: 'Farklı e-posta kullan',
      continueGuest: 'Üye olmadan okumaya devam et',
      privacyNote:
        'Yalnızca temel hesap bilgin (ad, e-posta) ve okuma tercihlerin saklanır; şifre tutulmaz, reklam veya izleyici yoktur.',
      privacyLinkLabel: 'Gizlilik & KVKK',
      inAppTitle: 'Giriş yapmak için sayfayı harici tarayıcıda aç',
      inAppBody:
        'LinkedIn veya Instagram gibi uygulama içi tarayıcılar Google girişini engeller ve tek kullanımlık e-posta bağlantısı başka tarayıcıda açılırsa oturumu tamamlayamaz. Sağ üst menüden (•••) Safari/Chrome ile aç veya bağlantıyı kopyala.',
      inAppCopyButton: 'Giriş bağlantısını kopyala',
      inAppCopied: 'Bağlantı kopyalandı!',
      configTitle: 'Supabase bağlantısı henüz aktif değil',
      configBody:
        'Giriş yöntemlerini etkinleştirmek için .env dosyasına (veya Cloudflare Workers ortam değişkenlerine) PUBLIC_SUPABASE_URL ve PUBLIC_SUPABASE_ANON_KEY ekleyip supabase/schema.sql dosyasını çalıştırın.',
    },
    profilePage: {
      pageTitle: 'Profilim — AtmacaLog',
      metaDescription: 'AtmacaLog okuyucu profili, senkronize kayıtlı yazılar, meslek filtresi ve hesap ayarları.',
      eyebrow: 'Okuyucu Profili',
      guestTitle: 'Misafir oturumu',
      guestBody: 'Yerel kayıtların giriş yaptığında hesabınla birleşir.',
      guestSyncCta: 'Google ile Devam Et',
      guestOtherCta: 'Şifresiz e-posta ile giriş',
      guestStatsSaved: 'Yerel kayıtlı yazı',
      guestStatsFollowed: 'Takip edilen AI editörü',
      displayNameLabel: 'Görünen Ad',
      saveNameButton: 'Kaydet',
      nameSavedToast: 'Güncellendi',
      professionTitle: 'İlgilenilen İçerikler',
      professionHint: 'Akışı alan ve alt başlıklarla filtrele.',
      interestsAllLabel: 'Tüm içerikler',
      interestsSubAllLabel: 'Tümü',
      interestsSubSuffix: 'alt kırılımı',
      interestsMenuLink: 'İlgilenilen İçerikler',
      savedTitle: 'Kayıtlı Analizler',
      savedEmpty: 'Kayıtlı analiz yok.',
      savedRemove: 'Kaldır',
      editorsTitle: 'Takip Edilen AI Editörleri',
      editorsHint: 'Takip listendeki editörler.',
      mutedBadge: 'Sessizde',
      unmuteButton: 'Sesi aç',
      accountTitle: 'Veri ve Hesap (KVKK / GDPR)',
      exportButton: 'JSON İndir',
      exportHint: 'Profil ve tercih verilerini indir.',
      deleteButton: 'Hesabı Sil',
      deleteConfirmButton: 'Kalıcı olarak sil',
      deleteCancelButton: 'Vazgeç',
      deleteHint: 'Hesabını ve verilerini kalıcı olarak siler.',
      deleteFailed: 'Hesap silinirken bir hata oluştu. Lütfen tekrar deneyin veya mert@atmacalog.com ile iletişime geçin.',
    },
    callback: {
      title: 'Giriş Tamamlanıyor — AtmacaLog',
      working: 'Oturum doğrulanıyor ve tercihlerin senkronize ediliyor…',
      failedTitle: 'Giriş tamamlanamadı',
      pkceMismatch:
        'Giriş bağlantısı, isteği yaptığın tarayıcıdan farklı bir tarayıcıda açıldı (LinkedIn uygulama içi tarayıcısından çıkışta sık görülür). Lütfen doğrudan bu tarayıcıdan yeni bir bağlantı iste.',
      retrySignIn: 'Tekrar giriş yap',
      backHome: 'Ana sayfaya dön',
    },
  },
};
