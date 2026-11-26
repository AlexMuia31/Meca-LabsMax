/** Built-in answers used when the AI backend is not configured or unavailable. */
export const LOCAL_ANSWERS: [RegExp, string][] = [
  [/how long|timeline|weeks|time to build|how fast/i, 'Most MVPs launch in 8 to 12 weeks. Larger products are planned in milestones, so you see working software every two weeks. Want me to draft an email so an engineer can give you a timeline for your idea?'],
  [/cost|price|pricing|budget|how much|quote|estimate/i, 'It depends on scope. Typical projects range from under $25k for a focused MVP to $150k+ for larger platforms. After a short call we send a written estimate, usually within two business days. I can draft that request for you now.'],
  [/own|ownership|\bip\b|code belong/i, 'You do. All code, designs and accounts are yours from the first commit.'],
  [/existing|take over|rescue|legacy|already have an app/i, 'Yes. We start with a code and infrastructure review, then give you an honest plan to stabilize and improve it.'],
  [/after launch|support|maintenance|maintain/i, 'We offer support plans for monitoring, updates and new features, or a clean hand-off to your in-house team.'],
  [/where|location|office|based|hub|time ?zone/i, "We're headquartered in Delaware, USA, with teams in London, Nairobi, Bengaluru, Singapore and São Paulo, so someone is always moving your project forward."],
  [/service|what do you (do|build)|offer|\bai\b|cloud|blockchain|web ?app|mobile/i, 'We design and build mobile and web apps end to end, plus the cloud, DevOps and AI features behind them. We also take on blockchain apps, ERP and internal tools, and system integrations.'],
  [/call|meet|talk to|human|person|phone/i, 'Happy to set that up. Book a 15-minute call from the contact section, or I can draft an email and an engineer will reply within one business day.'],
  [/^(hi|hey|hello|yo|good (morning|afternoon|evening))\b/i, 'Hello. Tell me a bit about the app or website you have in mind, or pick one of the options below.'],
];

export const GREETING =
  "Hi, I'm the MecaLabs assistant. I can answer questions, help you write an email to our team, or sketch a quick mockup of your idea. What are you working on?";

export const isMockupIntent = (t: string) => /mock ?up|sketch|wireframe|design my|prototype/i.test(t);
export const isEmailIntent = (t: string) => /email|write|draft|message|contact|reach|get started|start a project|hire/i.test(t);

export type Lead = { name: string; email: string; idea: string; budget: string; when: string };
export const fallbackDraft = (l: Lead) =>
  `Hi MecaLabs team,\n\nI'm ${l.name} and I'd like to talk about a new project.\n\nWhat I want to build:\n${l.idea}\n\nRough budget: ${l.budget}\nIdeal launch: ${l.when}\n\nCould we set up a short call to talk through scope and next steps?\n\nThanks,\n${l.name}\n${l.email}`;
