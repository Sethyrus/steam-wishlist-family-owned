import type es from './es';

export default {
  widgetToggle: '👪 Famiglia',
  widgetToggleCount: '👪 Famiglia ({count})',
  widgetUpdated: 'Aggiornato {when}. Clicca per aggiornare.',
  widgetHeadOne: '1 gioco della tua lista dei desideri è già della tua famiglia',
  widgetHeadMany: '{count} giochi della tua lista dei desideri sono già della tua famiglia',
  widgetEmpty: 'Nessuno per ora.',
  widgetErrorWishlist: 'Impossibile leggere la tua lista dei desideri',
  widgetErrorRefresh: 'Impossibile aggiornare; riprova più tardi',
  badgeExcludedSuffix: '(non condivisibile)',
  badgeTip: 'Qualcuno della tua Famiglia Steam lo possiede',
  badgeExcludedTip: 'Steam esclude questo gioco dalla condivisione familiare',
  timeJustNow: 'poco fa',
  timeMinutes: '{count} min fa',
  timeHours: '{count} h fa',
  localeAuto: 'Automatico',
  localeLabel: 'Lingua',
} satisfies Record<keyof typeof es, string>;
