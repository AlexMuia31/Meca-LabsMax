export const FAQ = [
  { q: 'How long does it take to build an app?', a: 'Most MVPs launch in 8 to 12 weeks. Larger products are planned in milestones, so you see working software every two weeks.' },
  { q: 'How much will my project cost?', a: 'It depends on scope. After a short call we send a written estimate with a clear range, usually within two business days.' },
  { q: 'Who owns the code?', a: 'You do. All code, designs and accounts are yours from the first commit.' },
  { q: 'Can you take over an existing app?', a: 'Yes. We start with a code and infrastructure review, then give you an honest plan to stabilize and improve it.' },
  { q: 'What happens after launch?', a: 'We offer support plans for monitoring, updates and new features, or a clean hand-off to your in-house team.' },
];

export const BUDGETS = ['Under $25k', '$25k – $75k', '$75k – $150k', '$150k+'];
export const CONTACT_EMAIL = 'business@meca-labs.com';

/** Fill the contact form from anywhere on the page (assistant, mockup tool). */
export type Prefill = { name?: string; email?: string; message?: string; budget?: string };
export const PREFILL_EVENT = 'mecalabs:prefill';
export function prefillContact(detail: Prefill) {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail }));
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
