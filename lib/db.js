import fs from 'fs';
import path from 'path';
export const FEE = 0.1;
export const NAMES = { 1: 'John Aeron', 2: 'Paolo Reyes', 3: 'Ana Cruz', 4: 'Leo Garcia' };
const FILE = path.join(process.cwd(), 'data', 'db.json');
const seed = () => ({
  project: { id: 1, title: 'Promo content for a bakery', budget: 4500, status: 'Freelancer Selection' },
  applications: [], invites: [], files: [], seq: 1,
  messages: [['Mary Kristine (Client)', 'Hi team! Excited to start.', '9:02'], ['John Aeron', 'Sharing poster drafts tomorrow.', '9:10']],
  transactions: [{ id: 1, title: 'Brand kit for a café', amount: 3000, fee: 300, status: 'Released' }],
  reviews: { 1: { n: 5, t: 'Great communication and delivered ahead of the deadline. Would work together again!', d: 'Oct 30' } },
});
const g = globalThis;
const isVercel = process.env.VERCEL === '1';
export function db() {
  if (!g.__sk) {
    try {
      g.__sk = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    } catch {
      g.__sk = seed();
    }
  }
  return g.__sk;
}
export function save() {
  if (isVercel) {
    console.warn('[sidekick] Skipping fs.writeFileSync on Vercel serverless filesystem (read-only). Data will not persist across invocations.');
    return;
  }
  try {
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    fs.writeFileSync(FILE, JSON.stringify(g.__sk));
  } catch {}
}
export function reset() {
  g.__sk = seed();
  save();
}
