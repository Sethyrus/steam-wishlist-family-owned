import type es from './es';

export default {
  widgetToggle: '👪 Family',
  widgetToggleCount: '👪 Family ({count})',
  widgetUpdated: 'Updated {when}. Click to refresh.',
  widgetHeadOne: '1 game on your wishlist is already owned by your family',
  widgetHeadMany: '{count} games on your wishlist are already owned by your family',
  widgetEmpty: 'None for now.',
  widgetErrorWishlist: 'Could not read your wishlist',
  widgetErrorRefresh: 'Could not refresh; please try again later',
  badgeExcludedSuffix: '(not shareable)',
  badgeTip: 'Someone in your Steam Family owns this',
  badgeExcludedTip: 'Steam excludes this game from Family Sharing',
  timeJustNow: 'just now',
  timeMinutes: '{count} min ago',
  timeHours: '{count} h ago',
  localeAuto: 'Automatic',
  localeLabel: 'Language',
} satisfies Record<keyof typeof es, string>;
