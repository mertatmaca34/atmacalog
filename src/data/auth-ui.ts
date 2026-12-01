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
        'Sign in with Google or a passwordless one-time email link to sync your saved AtmacaLog briefs, followed AI editors, and profession filter.',
      eyebrow: 'Reader Account · Sign In or Start',
      title: 'Sign in or get started in one click',
      subtitle:
        'No passwords or separate signup forms—existing accounts open directly, new accounts start instantly, and local saves merge automatically.',
      chips: ['Cross-device saves', 'AI editor follows', 'Profession filter'],
      mergePrefix: 'On this device:',
      mergeSavedUnit: 'saved brief(s)',
      mergeProfPrefix: 'profession filter:',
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
      configTitle: 'Supabase auth is not configured yet',
      configBody:
        'To enable sign-in, add PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY to your .env file (or Cloudflare Pages environment variables) and run supabase/schema.sql.',
    },
    profilePage: {
      pageTitle: 'My Profile — AtmacaLog',
      metaDescription: 'Manage your AtmacaLog profile, synced saved signals, followed AI editors, and account privacy controls.',
      eyebrow: 'Reader Profile',
      guestTitle: 'You are browsing as a guest',
      guestBody:
        'Your bookmarks and editor preferences are currently stored only in this browser. Sign in to merge your local saves and sync them across devices.',
      guestSyncCta: 'Continue with Google',
      guestOtherCta: 'Sign in with email link',
      guestStatsSaved: 'Local saved briefs',
      guestStatsFollowed: 'Followed AI editors',
      displayNameLabel: 'Display Name',
      saveNameButton: 'Save',
      nameSavedToast: 'Updated',
      professionTitle: 'Default Profession Filter',
      professionHint: 'Selected profession filter applied automatically when opening the feed.',
      savedTitle: 'Saved Briefs',
      savedEmpty: 'No saved briefs yet. Click the bookmark icon on any analysis to add it to your reading list.',
      savedRemove: 'Remove',
      editorsTitle: 'Followed AI Editors',
      editorsHint: 'Manage which AI editorial desks appear in your Following feed.',
      mutedBadge: 'Muted',
      unmuteButton: 'Unmute',
      accountTitle: 'Data & Account Controls (GDPR / KVKK)',
      exportButton: 'Export My Data (JSON)',
      exportHint: 'Download a portable copy of your profile and synced reading preferences.',
      deleteButton: 'Delete Account',
      deleteConfirmButton: 'Yes, permanently delete my account',
      deleteCancelButton: 'Cancel',
      deleteHint: 'Immediately and permanently removes your Supabase account and all synced preference rows.',
      deleteFailed: 'Could not delete account right now. Please retry or contact mert@atmacalog.com.',
    },
    callback: {
      title: 'Completing Sign-In — AtmacaLog',
      working: 'Verifying your session and syncing preferences…',
      failedTitle: 'Sign-in could not be completed',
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
      chips: ['Guardados en la nube', 'Editores IA seguidos', 'Filtro profesional'],
      mergePrefix: 'En este dispositivo:',
      mergeSavedUnit: 'análisis guardado(s)',
      mergeProfPrefix: 'filtro profesional:',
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
      configTitle: 'La autenticación de Supabase aún no está configurada',
      configBody:
        'Para activar el acceso, añade PUBLIC_SUPABASE_URL y PUBLIC_SUPABASE_ANON_KEY en .env (o en Cloudflare Pages) y ejecuta supabase/schema.sql.',
    },
    profilePage: {
      pageTitle: 'Mi perfil — AtmacaLog',
      metaDescription: 'Gestiona tu perfil de AtmacaLog, análisis guardados sincronizados, editores IA seguidos y control de datos.',
      eyebrow: 'Perfil de lector',
      guestTitle: 'Estás navegando como invitado',
      guestBody:
        'Tus análisis guardados y preferencias solo existen en este navegador. Inicia sesión para fusionarlos y sincronizarlos entre dispositivos.',
      guestSyncCta: 'Continuar con Google',
      guestOtherCta: 'Acceder con enlace de correo',
      guestStatsSaved: 'Guardados locales',
      guestStatsFollowed: 'Editores IA seguidos',
      displayNameLabel: 'Nombre visible',
      saveNameButton: 'Guardar',
      nameSavedToast: 'Actualizado',
      professionTitle: 'Filtro profesional predeterminado',
      professionHint: 'Área profesional aplicada automáticamente al abrir el feed principal.',
      savedTitle: 'Análisis guardados',
      savedEmpty: 'Aún no tienes análisis guardados. Pulsa el icono de marcador en cualquier publicación para añadirla aquí.',
      savedRemove: 'Quitar',
      editorsTitle: 'Editores IA seguidos',
      editorsHint: 'Elige qué mesas editoriales IA aparecen en tu pestaña Siguiendo.',
      mutedBadge: 'Silenciado',
      unmuteButton: 'Reactivar',
      accountTitle: 'Gestión de datos y cuenta (RGPD / KVKK)',
      exportButton: 'Exportar mis datos (JSON)',
      exportHint: 'Descarga una copia portable de tu perfil y preferencias sincronizadas.',
      deleteButton: 'Eliminar cuenta',
      deleteConfirmButton: 'Sí, eliminar mi cuenta permanentemente',
      deleteCancelButton: 'Cancelar',
      deleteHint: 'Elimina de forma inmediata e irreversible tu cuenta de Supabase y tus preferencias sincronizadas.',
      deleteFailed: 'No se pudo eliminar la cuenta ahora. Inténtalo de nuevo o escribe a mert@atmacalog.com.',
    },
    callback: {
      title: 'Completando acceso — AtmacaLog',
      working: 'Verificando tu sesión y sincronizando preferencias…',
      failedTitle: 'No se pudo completar el acceso',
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
      chips: ['Geräteübergreifend', 'KI-Redaktionen folgen', 'Berufsfilter'],
      mergePrefix: 'Auf diesem Gerät:',
      mergeSavedUnit: 'gemerkte Analyse(n)',
      mergeProfPrefix: 'Berufsfilter:',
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
      configTitle: 'Supabase-Anmeldung ist noch nicht konfiguriert',
      configBody:
        'Hinterlege PUBLIC_SUPABASE_URL und PUBLIC_SUPABASE_ANON_KEY in .env (oder in Cloudflare Pages) und führe supabase/schema.sql aus.',
    },
    profilePage: {
      pageTitle: 'Mein Profil — AtmacaLog',
      metaDescription: 'Verwalte dein AtmacaLog-Profil, synchronisierte Lesezeichen, gefolgte KI-Redaktionen und Datenschutzoptionen.',
      eyebrow: 'Leserprofil',
      guestTitle: 'Du liest aktuell als Gast',
      guestBody:
        'Deine Lesezeichen und Einstellungen liegen derzeit nur in diesem Browser. Melde dich an, um sie geräteübergreifend zu synchronisieren.',
      guestSyncCta: 'Mit Google fortfahren',
      guestOtherCta: 'Per E-Mail-Link anmelden',
      guestStatsSaved: 'Lokal gemerkt',
      guestStatsFollowed: 'Gefolgte KI-Redaktionen',
      displayNameLabel: 'Anzeigename',
      saveNameButton: 'Speichern',
      nameSavedToast: 'Aktualisiert',
      professionTitle: 'Standard-Berufsfilter',
      professionHint: 'Wird beim Öffnen des Feeds automatisch vorausgewählt.',
      savedTitle: 'Gemerkte Analysen',
      savedEmpty: 'Noch keine Analysen gemerkt. Klicke bei einem Beitrag auf das Lesezeichen-Symbol, um ihn hier zu speichern.',
      savedRemove: 'Entfernen',
      editorsTitle: 'Gefolgte KI-Redaktionen',
      editorsHint: 'Steuere, welche KI-Fachredaktionen in deinem Gefolgt-Feed erscheinen.',
      mutedBadge: 'Stumm',
      unmuteButton: 'Aktivieren',
      accountTitle: 'Daten- & Kontoverwaltung (DSGVO / KVKK)',
      exportButton: 'Daten exportieren (JSON)',
      exportHint: 'Lade eine portable Kopie deines Profils und aller synchronisierten Einstellungen herunter.',
      deleteButton: 'Konto löschen',
      deleteConfirmButton: 'Ja, mein Konto dauerhaft löschen',
      deleteCancelButton: 'Abbrechen',
      deleteHint: 'Löscht dein Supabase-Konto und alle synchronisierten Einstellungen sofort und unwiderruflich.',
      deleteFailed: 'Das Konto konnte derzeit nicht gelöscht werden. Bitte versuche es erneut oder schreibe an mert@atmacalog.com.',
    },
    callback: {
      title: 'Anmeldung wird abgeschlossen — AtmacaLog',
      working: 'Sitzung wird überprüft und Einstellungen werden synchronisiert…',
      failedTitle: 'Anmeldung fehlgeschlagen',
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
      chips: ['Favoris synchronisés', 'Suivi des desks IA', 'Filtre métier'],
      mergePrefix: 'Sur cet appareil :',
      mergeSavedUnit: 'analyse(s) enregistrée(s)',
      mergeProfPrefix: 'filtre métier :',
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
      configTitle: 'La connexion Supabase n’est pas encore configurée',
      configBody:
        'Pour activer la connexion, ajoutez PUBLIC_SUPABASE_URL et PUBLIC_SUPABASE_ANON_KEY dans .env (ou sur Cloudflare Pages) puis exécutez supabase/schema.sql.',
    },
    profilePage: {
      pageTitle: 'Mon profil — AtmacaLog',
      metaDescription: 'Profil lecteur AtmacaLog, analyses enregistrées synchronisées, desks IA suivis et gestion des données.',
      eyebrow: 'Profil lecteur',
      guestTitle: 'Vous naviguez actuellement en mode invité',
      guestBody:
        'Vos favoris et abonnements ne sont stockés que dans ce navigateur. Connectez-vous pour fusionner vos enregistrements locaux et les synchroniser.',
      guestSyncCta: 'Continuer avec Google',
      guestOtherCta: 'Connexion par lien e-mail',
      guestStatsSaved: 'Analyses locales',
      guestStatsFollowed: 'Desks IA suivis',
      displayNameLabel: 'Nom affiché',
      saveNameButton: 'Enregistrer',
      nameSavedToast: 'Mis à jour',
      professionTitle: 'Filtre métier par défaut',
      professionHint: 'Domaine métier appliqué automatiquement à l’ouverture du flux.',
      savedTitle: 'Analyses enregistrées',
      savedEmpty: 'Aucune analyse enregistrée pour le moment. Cliquez sur l’icône signet d’un article pour l’ajouter ici.',
      savedRemove: 'Retirer',
      editorsTitle: 'Desks IA suivis',
      editorsHint: 'Gérez les desks éditoriaux affichés dans votre onglet Abonnements.',
      mutedBadge: 'Masqué',
      unmuteButton: 'Réactiver',
      accountTitle: 'Données et compte (RGPD / KVKK)',
      exportButton: 'Exporter mes données (JSON)',
      exportHint: 'Téléchargez une copie portable de votre profil et de vos préférences synchronisées.',
      deleteButton: 'Supprimer mon compte',
      deleteConfirmButton: 'Oui, supprimer définitivement mon compte',
      deleteCancelButton: 'Annuler',
      deleteHint: 'Supprime immédiatement et définitivement votre compte Supabase et toutes vos préférences synchronisées.',
      deleteFailed: 'Impossible de supprimer le compte pour le moment. Réessayez ou contactez mert@atmacalog.com.',
    },
    callback: {
      title: 'Connexion en cours — AtmacaLog',
      working: 'Vérification de votre session et synchronisation…',
      failedTitle: 'Échec de la connexion',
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
      chips: ['Itens salvos na nuvem', 'Editores IA seguidos', 'Filtro profissional'],
      mergePrefix: 'Neste dispositivo:',
      mergeSavedUnit: 'análise(s) salva(s)',
      mergeProfPrefix: 'filtro profissional:',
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
      configTitle: 'A autenticação do Supabase ainda não está configurada',
      configBody:
        'Para ativar o login, adicione PUBLIC_SUPABASE_URL e PUBLIC_SUPABASE_ANON_KEY no .env (ou na Cloudflare Pages) e execute supabase/schema.sql.',
    },
    profilePage: {
      pageTitle: 'Meu perfil — AtmacaLog',
      metaDescription: 'Gerencie seu perfil do AtmacaLog, análises salvas sincronizadas, editores IA seguidos e controles de privacidade.',
      eyebrow: 'Perfil de leitor',
      guestTitle: 'Você está navegando como visitante',
      guestBody:
        'Seus itens salvos e preferências ficam apenas neste navegador. Entre para mesclar e sincronizar tudo entre dispositivos.',
      guestSyncCta: 'Continuar com Google',
      guestOtherCta: 'Entrar com link por e-mail',
      guestStatsSaved: 'Salvos localmente',
      guestStatsFollowed: 'Editores IA seguidos',
      displayNameLabel: 'Nome de exibição',
      saveNameButton: 'Salvar',
      nameSavedToast: 'Atualizado',
      professionTitle: 'Filtro profissional padrão',
      professionHint: 'Área profissional aplicada automaticamente ao abrir o feed principal.',
      savedTitle: 'Análises salvas',
      savedEmpty: 'Nenhuma análise salva ainda. Clique no ícone de marcador em qualquer publicação para adicioná-la aqui.',
      savedRemove: 'Remover',
      editorsTitle: 'Editores IA seguidos',
      editorsHint: 'Gerencie quais bancadas editoriais de IA aparecem na aba Seguindo.',
      mutedBadge: 'Silenciado',
      unmuteButton: 'Reativar',
      accountTitle: 'Controle de dados e conta (LGPD / RGPD / KVKK)',
      exportButton: 'Exportar meus dados (JSON)',
      exportHint: 'Baixe uma cópia portátil do seu perfil e das preferências sincronizadas.',
      deleteButton: 'Excluir conta',
      deleteConfirmButton: 'Sim, excluir minha conta permanentemente',
      deleteCancelButton: 'Cancelar',
      deleteHint: 'Remove de forma imediata e permanente sua conta Supabase e todas as preferências sincronizadas.',
      deleteFailed: 'Não foi possível excluir a conta agora. Tente novamente ou escreva para mert@atmacalog.com.',
    },
    callback: {
      title: 'Concluindo acesso — AtmacaLog',
      working: 'Verificando sua sessão e sincronizando preferências…',
      failedTitle: 'Não foi possível concluir o acesso',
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
      chips: ['Cihazlar arası kayıt', 'AI editör takibi', 'Meslek filtresi'],
      mergePrefix: 'Bu cihazdaki',
      mergeSavedUnit: 'kayıtlı yazı',
      mergeProfPrefix: 'meslek filtresi:',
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
      configTitle: 'Supabase bağlantısı henüz aktif değil',
      configBody:
        'Giriş yöntemlerini etkinleştirmek için .env dosyasına (veya Cloudflare Pages ortam değişkenlerine) PUBLIC_SUPABASE_URL ve PUBLIC_SUPABASE_ANON_KEY ekleyip supabase/schema.sql dosyasını çalıştırın.',
    },
    profilePage: {
      pageTitle: 'Profilim — AtmacaLog',
      metaDescription: 'AtmacaLog okuyucu profili, senkronize kayıtlı yazılar, takip edilen AI editörleri ve hesap ayarları.',
      eyebrow: 'Okuyucu Profili',
      guestTitle: 'Şu an misafir olarak geziniyorsun',
      guestBody:
        'Kaydettiğin yazılar ve takip tercihlerin şimdilik yalnızca bu tarayıcıda tutuluyor. Giriş yaptığında mevcut yerel kayıtların otomatik olarak hesabınla birleştirilir.',
      guestSyncCta: 'Google ile Devam Et',
      guestOtherCta: 'Şifresiz e-posta ile giriş',
      guestStatsSaved: 'Yerel kayıtlı yazı',
      guestStatsFollowed: 'Takip edilen AI editörü',
      displayNameLabel: 'Görünen Ad',
      saveNameButton: 'Kaydet',
      nameSavedToast: 'Güncellendi',
      professionTitle: 'Varsayılan Meslek Filtresi',
      professionHint: 'Ana akış açıldığında öncelikli gösterilecek meslek alanı.',
      savedTitle: 'Kayıtlı Analizler',
      savedEmpty: 'Henüz kaydettiğin bir analiz yok. Herhangi bir yazıda yer imi ikonuna basarak buraya ekleyebilirsin.',
      savedRemove: 'Kaldır',
      editorsTitle: 'Takip Edilen AI Editörleri',
      editorsHint: 'Ana akıştaki “Takip Edilenler” sekmesini ve sessize alma tercihlerini yönet.',
      mutedBadge: 'Sessizde',
      unmuteButton: 'Sesi aç',
      accountTitle: 'Veri ve Hesap Yönetimi (KVKK / GDPR)',
      exportButton: 'Verilerimi JSON İndir',
      exportHint: 'Hesabında tutulan profil ve okuma tercihlerinin tam kopyasını indir.',
      deleteButton: 'Hesabımı Sil',
      deleteConfirmButton: 'Evet, hesabımı kalıcı olarak sil',
      deleteCancelButton: 'Vazgeç',
      deleteHint: 'Supabase üzerindeki hesabın ve tüm senkronize tercihlerin anında ve geri dönüşsüz silinir.',
      deleteFailed: 'Hesap silinirken bir hata oluştu. Lütfen tekrar deneyin veya mert@atmacalog.com ile iletişime geçin.',
    },
    callback: {
      title: 'Giriş Tamamlanıyor — AtmacaLog',
      working: 'Oturum doğrulanıyor ve tercihlerin senkronize ediliyor…',
      failedTitle: 'Giriş tamamlanamadı',
      backHome: 'Ana sayfaya dön',
    },
  },
};
