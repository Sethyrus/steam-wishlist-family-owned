import type es from './es';

export default {
  widgetToggle: '👪 Famille',
  widgetToggleCount: '👪 Famille ({count})',
  widgetUpdated: "Mis à jour {when}. Cliquez pour actualiser.",
  widgetHeadOne: '1 jeu de votre liste de souhaits appartient déjà à votre famille',
  widgetHeadMany: '{count} jeux de votre liste de souhaits appartiennent déjà à votre famille',
  widgetEmpty: "Aucun pour l'instant.",
  widgetErrorWishlist: 'Impossible de lire votre liste de souhaits',
  widgetErrorRefresh: "Impossible d'actualiser, réessayez plus tard",
  badgeExcludedSuffix: '(non partageable)',
  badgeTip: "Quelqu'un de votre Famille Steam le possède",
  badgeExcludedTip: 'Steam exclut ce jeu du partage familial',
  timeJustNow: "à l'instant",
  timeMinutes: 'il y a {count} min',
  timeHours: 'il y a {count} h',
  localeAuto: 'Automatique',
  localeLabel: 'Langue',
} satisfies Record<keyof typeof es, string>;
