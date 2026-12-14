import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AVATAR_INTRO,
  EXPERIENCE_ITEMS,
  HERO_HOTSPOTS,
  HERO_METRICS,
  PROJECTS,
  SKILL_DOMAINS,
} from '../data/portfolioData';
import {
  auditSeoMetadata,
  buildCanonicalUrl,
  buildMailtoHref,
  filterSkillDomains,
  validateContactForm,
} from './portfolioLogic';

test('filterSkillDomains returns all domains for "all" and filters by category accurately', () => {
  const all = filterSkillDomains(SKILL_DOMAINS, 'all');
  assert.equal(all.length, SKILL_DOMAINS.length);

  const security = filterSkillDomains(SKILL_DOMAINS, 'security');
  assert.equal(security.length, 1);
  assert.equal(security[0].id, 'network-security');

  const cloud = filterSkillDomains(SKILL_DOMAINS, 'cloud');
  assert.equal(cloud.length, 2);
});

test('validateContactForm catches invalid inputs and accepts valid submissions', () => {
  const empty = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const badEmail = validateContactForm({
    name: 'Aarav',
    email: 'not-an-email',
    message: 'Interested in discussing firewall ops.',
  });
  assert.equal(badEmail.valid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);

  const valid = validateContactForm({
    name: 'Aarav Patel',
    email: 'aarav@company.com',
    message: 'Looking for an L2 Infrastructure Lead for our hybrid cloud team.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref encodes subject and body safely', () => {
  const href = buildMailtoHref('jainilko1@gmail.com', {
    name: 'Aarav & Co',
    email: 'aarav@company.com',
    message: 'Hello Jainil, let us connect!',
  });
  assert.ok(href.startsWith('mailto:jainilko1@gmail.com?subject='));
  assert.ok(href.includes('Aarav%20%26%20Co'));
  assert.ok(href.includes('aarav%40company.com'));
});

test('SEO metadata audit and canonical URL builder pass guidelines', () => {
  const canonical = buildCanonicalUrl('https://jainilkhatri.vercel.app/', '/');
  assert.equal(canonical, 'https://jainilkhatri.vercel.app/');

  const audit = auditSeoMetadata({
    title: 'Jainil Khatri (jainilkhatri) | IT System & Security Admin',
    description:
      'Official portfolio of Jainil Khatri (jainilkhatri), IT System & Security Administrator specializing in M365, UTM Firewalls, RMM automation, and cloud security.',
    canonical,
    ogTitle: 'Jainil Khatri (jainilkhatri) | IT System & Security Admin',
    ogDescription:
      'Official portfolio of Jainil Khatri (jainilkhatri): interactive 3D IT infrastructure, Microsoft 365, UTM firewalls, RMM automation, and cloud security.',
  });
  assert.equal(audit.passed, true, `SEO issues: ${audit.issues.join('; ')}`);
});

test('3D desk avatar intro and portfolio datasets are complete', () => {
  assert.equal(HERO_HOTSPOTS[0].id, 'avatar');
  assert.ok(AVATAR_INTRO.greeting.includes('Jainil'));
  assert.ok(AVATAR_INTRO.summary.includes('Layer 2 network loop'));
  assert.equal(HERO_METRICS.length, 4);
  assert.equal(EXPERIENCE_ITEMS.length, 3);
  assert.equal(PROJECTS.length, 3);
});
