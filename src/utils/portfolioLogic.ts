import type { SkillCategory, SkillDomain } from '../data/portfolioData';

export function filterSkillDomains(
  domains: SkillDomain[],
  category: SkillCategory,
): SkillDomain[] {
  if (category === 'all') return domains;
  return domains.filter((d) => d.category === category);
}

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (trimmedMessage.length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(recipientEmail: string, input: ContactFormInput): string {
  const subject = encodeURIComponent(`Portfolio Inquiry from ${input.name.trim()}`);
  const body = encodeURIComponent(
    `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\n\n${input.message.trim()}`,
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function buildCanonicalUrl(origin: string, pathname: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${cleanOrigin}${cleanPath}`;
}

export interface SeoAuditInput {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
}

export function auditSeoMetadata(meta: SeoAuditInput): { passed: boolean; issues: string[] } {
  const issues: string[] = [];
  if (meta.title.length < 30 || meta.title.length > 65) {
    issues.push(`Title length (${meta.title.length}) should be between 30 and 65 characters.`);
  }
  if (meta.description.length < 120 || meta.description.length > 165) {
    issues.push(`Meta description length (${meta.description.length}) should be between 120 and 165 characters.`);
  }
  if (!meta.canonical.startsWith('http')) {
    issues.push('Canonical URL must be an absolute HTTP(S) URL.');
  }
  if (!meta.ogTitle || !meta.ogDescription) {
    issues.push('OpenGraph title and description are required.');
  }
  return {
    passed: issues.length === 0,
    issues,
  };
}
