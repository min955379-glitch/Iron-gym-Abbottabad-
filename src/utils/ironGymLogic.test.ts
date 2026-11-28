import test from 'node:test';
import assert from 'node:assert/strict';
import { IRON_GYM_INITIAL_REVIEWS, IRON_GYM_ZONES } from '../data/ironGymData';
import {
  buildGoalPlan,
  computeRatingSummary,
  filterZones,
  getThemeLabel,
  maskPakistaniPhone,
  parseStoredTheme,
  shouldRevealSection,
  shouldShowScrollToTop,
  toggleFaqItem,
  toggleTheme,
  validatePakistaniPhone,
  validateReviewInput,
  validateTrialInput,
} from './ironGymLogic';

test('filterZones filters by category and search query accurately', () => {
  const strength = filterZones(IRON_GYM_ZONES, 'Strength & Iron', '');
  assert.equal(strength.length, 3);

  const precor = filterZones(IRON_GYM_ZONES, 'All', 'Precor');
  assert.equal(precor.length, 1);
  assert.equal(precor[0].id, 'precor-cable-rig');
});

test('buildGoalPlan returns accurate equipment and split recommendations', () => {
  const fatLoss = buildGoalPlan('fat-loss');
  assert.equal(fatLoss.recommendedZoneTitle, 'Treadmill & Indoor Cycling Zone');
  assert.ok(fatLoss.stations.length >= 3);

  const muscle = buildGoalPlan('muscle');
  assert.equal(muscle.recommendedZoneTitle, 'Free Weights & Bicep Preacher Floor');
});

test('validatePakistaniPhone normalizes 03XX and +92 mobile formats and masks safely', () => {
  const local = validatePakistaniPhone('0310-9809394');
  assert.equal(local.valid, true);
  assert.equal(local.normalized, '+92 310 9809394');
  assert.equal(maskPakistaniPhone(local.normalized), '+92 310 ***9394');

  const intl = validatePakistaniPhone('+923109809394');
  assert.equal(intl.valid, true);
  assert.equal(intl.normalized, '+92 310 9809394');

  const bad = validatePakistaniPhone('12345');
  assert.equal(bad.valid, false);
});

test('validateTrialInput blocks Friday off-day bookings and enforces required fields', () => {
  // 2026-12-04 is a Friday
  const fridayErrs = validateTrialInput({
    fullName: 'Bilal Khan',
    phone: '03109809394',
    zoneTitle: 'Free Weights & Bicep Preacher Floor',
    preferredShift: "Men's Evening (04:30 PM – 11:00 PM)",
    preferredDate: '2026-12-04',
    goal: 'Strength training',
  });
  assert.ok(fridayErrs.preferredDate);

  // 2026-12-05 is a Saturday
  const satOk = validateTrialInput({
    fullName: 'Bilal Khan',
    phone: '03109809394',
    zoneTitle: 'Free Weights & Bicep Preacher Floor',
    preferredShift: "Men's Evening (04:30 PM – 11:00 PM)",
    preferredDate: '2026-12-05',
    goal: 'Strength training',
  });
  assert.equal(Object.keys(satOk).length, 0);
});

test('validateReviewInput and computeRatingSummary compute accurate ratings', () => {
  const invalid = validateReviewInput({ authorName: 'A', title: 'Ok', rating: 6, comment: 'Short' });
  assert.ok(invalid.authorName);
  assert.ok(invalid.title);
  assert.ok(invalid.rating);
  assert.ok(invalid.comment);

  const summary = computeRatingSummary(IRON_GYM_INITIAL_REVIEWS);
  assert.equal(summary.totalReviews, 12);
  assert.equal(summary.averageRating, 5);
});

test('shouldShowScrollToTop activates only after scrolling past the Hero section', () => {
  assert.equal(shouldShowScrollToTop(720), false);
  assert.equal(shouldShowScrollToTop(120), false);
  assert.equal(shouldShowScrollToTop(64), true);
  assert.equal(shouldShowScrollToTop(-180), true);
  assert.equal(shouldShowScrollToTop(Number.NaN), false);
});

test('toggleFaqItem expands collapsed items and collapses open items cleanly', () => {
  const afterOpen = toggleFaqItem(['faq-personal-training'], 'faq-peak-hours');
  assert.deepEqual(afterOpen, ['faq-personal-training', 'faq-peak-hours']);

  const afterClose = toggleFaqItem(afterOpen, 'faq-personal-training');
  assert.deepEqual(afterClose, ['faq-peak-hours']);
});

test('shouldRevealSection triggers when section enters or passes viewport threshold', () => {
  assert.equal(shouldRevealSection(1100, 900), false);
  assert.equal(shouldRevealSection(820, 900), true);
  assert.equal(shouldRevealSection(-150, 900), true);
});

test('theme helpers toggle cleanly between Dark Iron and Light Energy', () => {
  assert.equal(toggleTheme('dark-iron'), 'light-energy');
  assert.equal(toggleTheme('light-energy'), 'dark-iron');
  assert.equal(getThemeLabel('dark-iron'), 'Dark Iron');
  assert.equal(getThemeLabel('light-energy'), 'Light Energy');
  assert.equal(parseStoredTheme('light-energy'), 'light-energy');
  assert.equal(parseStoredTheme('unknown'), 'dark-iron');
  assert.equal(parseStoredTheme(null), 'dark-iron');
});




