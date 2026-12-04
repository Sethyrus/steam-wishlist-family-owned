import type es from './es';

export default {
  widgetToggle: '👪 Familie',
  widgetToggleCount: '👪 Familie ({count})',
  widgetUpdated: 'Aktualisiert {when}. Klicken zum Aktualisieren.',
  widgetHeadOne: '1 Spiel auf deiner Wunschliste gehört bereits deiner Familie',
  widgetHeadMany: '{count} Spiele auf deiner Wunschliste gehören bereits deiner Familie',
  widgetEmpty: 'Derzeit keins.',
  widgetErrorWishlist: 'Wunschliste konnte nicht gelesen werden',
  widgetErrorRefresh: 'Aktualisierung fehlgeschlagen; bitte später erneut versuchen',
  badgeExcludedSuffix: '(nicht teilbar)',
  badgeTip: 'Jemand aus deiner Steam-Familie besitzt es',
  badgeExcludedTip: 'Steam schließt dieses Spiel von der Familienbibliothek aus',
  timeJustNow: 'gerade eben',
  timeMinutes: 'vor {count} Min.',
  timeHours: 'vor {count} Std.',
  localeAuto: 'Automatisch',
  localeLabel: 'Sprache',
} satisfies Record<keyof typeof es, string>;
