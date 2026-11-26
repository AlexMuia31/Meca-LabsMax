/** Template content for the idea-to-mockup tool. Used directly when no AI backend is configured,
 *  and as the base that AI-generated content is merged over. */
export type Template = {
  re: RegExp;
  c: string;
  tabs: string[];
  greet: string;
  hero: [string, string, string];
  chips: string[];
  items: [string, string, string][];
  det: [string, string, [string, string][], string];
  feats: string[];
  web: [string, string, string];
};
export type MockSpec = Omit<Template, 're'> & { name: string };

export const TEMPLATES: Record<string, Template> = {
  food:    { re: /food|restaurant|deliver|meal|bakery|cafe|coffee|pizza|kitchen|grocery|order ahead/i, c: '#f2683c', tabs: ['Home', 'Search', 'Orders', 'Profile'], greet: 'Good evening', hero: ['Free delivery', 'On your first 3 orders', 'Order now'], chips: ['Popular', 'Near you', 'Healthy', 'Desserts'], items: [['Today’s special', '15–20 min', '$12'], ['Family combo', '25 min', '$28'], ['Fresh salad bowl', '10 min', '$9']], det: ['Today’s special', 'Hand-made, delivered hot from a local kitchen.', [['4.8', 'Rating'], ['18m', 'Delivery'], ['$12', 'Price']], 'Add to order'], feats: ['Order ahead', 'Live tracking', 'Rewards'], web: ['Fresh food, delivered fast', 'Order from local favorites and track every step to your door.', 'Order now'] },
  fit:     { re: /fit|gym|workout|exercise|health|yoga|run|coach|wellness|diet/i, c: '#22b07d', tabs: ['Today', 'Plans', 'Progress', 'Me'], greet: 'Ready to train?', hero: ['Day 12 of 30', '3 workouts left this week', 'Start workout'], chips: ['Strength', 'Cardio', 'Mobility', 'Yoga'], items: [['Full body strength', '35 min', '•'], ['Morning run', '5 km', '•'], ['Core and stretch', '15 min', '•']], det: ['Full body strength', 'Eight moves, three rounds. Built for steady progress.', [['35m', 'Time'], ['420', 'kcal'], ['8', 'Moves']], 'Start now'], feats: ['Custom plans', 'Progress charts', 'Coach chat'], web: ['Train smarter, every day', 'Personal plans, real coaching and progress you can see.', 'Start free'] },
  money:   { re: /money|pay|bank|finance|wallet|crypto|spend|budget app|invest|transfer|fintech/i, c: '#5590f1', tabs: ['Home', 'Cards', 'Send', 'Profile'], greet: 'Total balance', hero: ['$4,280.50', '+$320 this month', 'Send money'], chips: ['All', 'Income', 'Bills', 'Transfers'], items: [['Grocery store', 'Today', '-$54'], ['Salary', 'Yesterday', '+$2,400'], ['Sent to Alex', 'Mon', '-$40']], det: ['Send money', 'Instant transfers to anyone, with no hidden fees.', [['$0', 'Fees'], ['1s', 'Speed'], ['24/7', 'Support']], 'Continue'], feats: ['Instant transfers', 'Spending insights', 'Secure by default'], web: ['Money that moves as fast as you', 'Send, save and track spending in one simple app.', 'Get the app'] },
  book:    { re: /book|appointment|clinic|doctor|salon|barber|schedule|reserv|dental|spa/i, c: '#2a9df4', tabs: ['Home', 'Book', 'Visits', 'Profile'], greet: 'Welcome back', hero: ['Next visit', 'Thu, 10:30 AM', 'Reschedule'], chips: ['All', 'Today', 'This week', 'Favorites'], items: [['General consultation', '30 min', '$60'], ['Follow-up visit', '15 min', '$35'], ['Check-up', '45 min', '$80']], det: ['General consultation', 'Pick a time that works. Reminders are sent automatically.', [['4.9', 'Rating'], ['30m', 'Length'], ['$60', 'Price']], 'Book this time'], feats: ['Online booking', 'Reminders', 'Easy payments'], web: ['Book in seconds, not phone calls', 'Real-time availability, reminders and payments in one place.', 'Book now'] },
  shop:    { re: /shop|store|ecommerce|e-commerce|sell|boutique|fashion|clothing|product|marketplace/i, c: '#8b5cf6', tabs: ['Shop', 'Search', 'Cart', 'Me'], greet: 'New arrivals', hero: ['Spring drop', 'Up to 30% off', 'Shop now'], chips: ['New', 'Best sellers', 'Sale', 'Gifts'], items: [['Everyday tote', 'In stock', '$48'], ['Linen shirt', '3 colors', '$64'], ['Canvas sneakers', 'New', '$85']], det: ['Everyday tote', 'Durable canvas, built for everyday carry.', [['4.7', 'Reviews'], ['Free', 'Shipping'], ['30d', 'Returns']], 'Add to cart'], feats: ['Fast checkout', 'Wishlists', 'Order tracking'], web: ['Pieces you’ll wear on repeat', 'Thoughtful essentials, shipped free over $50.', 'Shop the drop'] },
  home:    { re: /real estate|property|propert|house|home|rent|apartment|realtor|listing/i, c: '#0f9d8a', tabs: ['Explore', 'Saved', 'Tours', 'Me'], greet: 'Find your place', hero: ['42 new listings', 'Near downtown', 'View map'], chips: ['Buy', 'Rent', '2+ beds', 'Pets ok'], items: [['3-bed family home', 'Oak Park', '$420k'], ['Modern loft', 'Downtown', '$2.1k/mo'], ['Townhouse', 'Riverside', '$365k']], det: ['3-bed family home', 'Bright, updated and close to schools and parks.', [['3', 'Beds'], ['2', 'Baths'], ['1,850', 'Sq ft']], 'Schedule a tour'], feats: ['Smart search', 'Virtual tours', 'Agent chat'], web: ['Find a home you’ll love', 'Browse verified listings and book tours in a tap.', 'Start searching'] },
  learn:   { re: /learn|course|school|educat|tutor|class|student|teach|lesson/i, c: '#f59e0b', tabs: ['Learn', 'Courses', 'Progress', 'Me'], greet: 'Keep your streak', hero: ['7-day streak', 'Lesson 4 of 12', 'Continue'], chips: ['All', 'Beginner', 'Popular', 'New'], items: [['Getting started', '12 min', '✓'], ['Core concepts', '18 min', '•'], ['Practice quiz', '10 Qs', '•']], det: ['Core concepts', 'Short lessons with quick checks so it actually sticks.', [['18m', 'Length'], ['4.9', 'Rating'], ['12', 'Lessons']], 'Start lesson'], feats: ['Bite-size lessons', 'Streaks', 'Certificates'], web: ['Learn something real in 10 minutes a day', 'Short lessons, instant feedback and progress you can track.', 'Start learning'] },
  gen:     { re: /./, c: '#5590f1', tabs: ['Home', 'Explore', 'Inbox', 'Profile'], greet: 'Welcome', hero: ['Your dashboard', 'Everything in one place', 'Get started'], chips: ['All', 'Recent', 'Saved', 'Shared'], items: [['Getting started', 'Today', '→'], ['Your first project', '2 steps', '→'], ['Invite your team', 'Optional', '→']], det: ['Your first project', 'Set it up in a few taps and invite your team when ready.', [['2m', 'Setup'], ['Free', 'Plan'], ['24/7', 'Support']], 'Continue'], feats: ['Simple onboarding', 'Real-time sync', 'Secure login'], web: ['The simplest way to get it done', 'One place for your work, your team and your customers.', 'Get started'] },
};

export const pick = (t: string): Template => Object.values(TEMPLATES).find((x) => x.re.test(t)) ?? TEMPLATES.gen;

export function nameFrom(t: string): string {
  const m = t.match(/\b(?:for|called|named)\s+(?:my\s+|our\s+|a\s+|an\s+|the\s+)?([A-Za-z][\w'’-]*)(?:\s+([A-Za-z][\w'’-]*))?/);
  const STOP = /^(people|customers|users|local|small|my|our|the|a|an|teams|students)$/i;
  const JOIN = /^(where|that|with|to|and|who|which|so|in|on|for|of|app|website|site|agency|business|company)$/i;
  let n = m && !STOP.test(m[1]) ? (m[2] && !JOIN.test(m[2]) ? `${m[1]} ${m[2]}` : m[1]) : '';
  n = n.replace(/\b\w/g, (c) => c.toUpperCase());
  if (!n) { const w = (t.match(/[A-Za-z]{4,}/g) || []).filter((x) => !/^(with|that|where|this|from|want|need|would|like|their|they|your|have|make|build|website|mobile|could)$/i.test(x)); n = (w.find((x) => pick(x) !== TEMPLATES.gen) || w[1] || w[0] || 'Your app'); }
  n = n.charAt(0).toUpperCase() + n.slice(1);
  return n.length > 16 ? n.slice(0, 16) : n;
}

export function buildSpec(idea: string, ai?: Partial<MockSpec> | null): MockSpec {
  const { re: _re, ...base } = pick(idea);
  void _re;
  const spec: MockSpec = { ...base, name: nameFrom(idea) };
  if (!ai) return spec;
  // Only accept well-formed AI fields; keep template values otherwise.
  const ok = (v: unknown, n?: number) => Array.isArray(v) && (n === undefined || v.length >= n);
  if (typeof ai.name === 'string' && ai.name.trim()) spec.name = ai.name.trim().slice(0, 16);
  if (typeof ai.c === 'string' && /^#[0-9a-f]{6}$/i.test(ai.c)) spec.c = ai.c;
  if (typeof ai.greet === 'string') spec.greet = ai.greet;
  if (ok(ai.hero, 3)) spec.hero = ai.hero!.slice(0, 3).map(String) as MockSpec['hero'];
  if (ok(ai.chips, 2)) spec.chips = ai.chips!.slice(0, 4).map(String);
  if (ok(ai.tabs, 3)) spec.tabs = ai.tabs!.slice(0, 4).map(String);
  if (ok(ai.items, 3) && ai.items!.every((i) => ok(i, 3))) spec.items = ai.items!.slice(0, 3).map((i) => i.slice(0, 3).map(String)) as MockSpec['items'];
  if (ok(ai.feats, 3)) spec.feats = ai.feats!.slice(0, 3).map(String);
  if (ok(ai.web, 3)) spec.web = ai.web!.slice(0, 3).map(String) as MockSpec['web'];
  if (ok(ai.det, 4) && ok(ai.det![2], 3)) spec.det = [String(ai.det![0]), String(ai.det![1]), (ai.det![2] as [string, string][]).slice(0, 3).map((k) => [String(k[0]), String(k[1])] as [string, string]), String(ai.det![3])];
  return spec;
}
