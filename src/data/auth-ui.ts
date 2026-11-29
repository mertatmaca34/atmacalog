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
};
