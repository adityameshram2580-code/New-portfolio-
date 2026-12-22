import type { PortfolioProject, ReelSlot } from '../data/portfolioData';

export interface ContactFormInput {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function filterProjectsByCategory(
  projects: PortfolioProject[],
  category: string
): PortfolioProject[] {
  if (!category || category === 'All') {
    return projects;
  }
  return projects.filter((project) =>
    project.categories.some((c) => c.toLowerCase() === category.toLowerCase())
  );
}

export function filterReelsByCategory(reels: ReelSlot[], category: string): ReelSlot[] {
  if (!category || category === 'All') {
    return reels;
  }
  return reels.filter((reel) => reel.category.toLowerCase() === category.toLowerCase());
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!input.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.projectType.trim()) {
    errors.projectType = 'Please select a project type.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoUrl(recipientEmail: string, input: ContactFormInput): string {
  const subject = `[Portfolio Inquiry] ${input.projectType} — ${input.name.trim()}`;
  const lines = [
    `Hello Riya,`,
    '',
    input.message.trim(),
    '',
    '---',
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    input.company.trim() ? `Company / Brand: ${input.company.trim()}` : null,
    `Project Type: ${input.projectType}`,
  ].filter((line): line is string => line !== null);

  const params = new URLSearchParams({
    subject,
    body: lines.join('\n'),
  });

  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}

export function wrapIndex(currentIndex: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return (currentIndex + delta + length) % length;
}
