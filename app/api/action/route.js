import { NextResponse } from 'next/server';
import { db, save, reset, FEE, NAMES } from '@/lib/db';
export const dynamic = 'force-dynamic';
const SHORT = { student: 'John Aeron', client: 'Mary Kristine (Client)', admin: 'Admin' };
const open = s => ['In Progress', 'Submitted for Review', 'Revision Requested', 'Completed'].includes(s);
export async function POST(req) {
  const b = await req.json(), d = db(), p = d.project, role = b.role;
  const out = (msg, error) => { if (!error) save(); return NextResponse.json({ state: d, msg, error }); };
  const need = (r, m) => (role !== r ? out(null, m || `Only a ${r} can do this`) : null);
  switch (b.action) {
    case 'login': return ['student', 'client', 'admin'].includes(b.role) ? out('Signed in') : out(null, 'Invalid account type');
    case 'apply': {
      const e = need('student'); if (e) return e;
      if (d.applications.some(a => a.projectId == b.projectId && a.userId == 1)) return out(null, 'You already applied');
      d.applications.push({ id: d.seq++, projectId: b.projectId, userId: 1, proposal: (b.proposal || '').trim() || 'No message', status: 'Pending' });
      return out('Proposal sent');
    }
    case 'invite': {
      const e = need('client'); if (e) return e;
      const it = b.items || [];
      if (!it.length) return out(null, 'Select at least one freelancer');
      if (it.some(i => !i.role?.trim() || !(i.amount > 0))) return out(null, 'Each freelancer needs a role and amount');
      const total = it.reduce((a, i) => a + i.amount, 0);
      if (total > p.budget) return out(null, `Total exceeds the ₱${p.budget.toLocaleString()} budget`);
      d.invites = it.map(i => ({ id: d.seq++, freelancerId: i.freelancerId, role: i.role, amount: i.amount, fee: i.amount * FEE, payout: i.amount * (1 - FEE), status: 'Awaiting' }));
      p.status = 'Awaiting Acceptance';
      return out('Invitations sent');
    }
    case 'respond': {
      if (b.all || b.accept !== false) d.invites.forEach(v => { if (b.all || v.id === b.inviteId) v.status = 'Accepted'; });
      else { d.invites = []; p.status = 'Freelancer Selection'; return out('Invitation declined – client can select again'); }
      if (d.invites.length && d.invites.every(v => v.status === 'Accepted')) {
        p.status = 'In Progress';
        d.messages.push(['System', 'Workspace created for ' + p.title, 'Now']);
        return out('Everyone accepted – workspace created');
      }
      return out('Accepted');
    }
    case 'chat': {
      if (!open(p.status)) return out(null, 'Workspace opens after everyone accepts');
      const t = (b.text || '').trim().slice(0, 500); if (!t) return out(null, 'Message is empty');
      d.messages.push([SHORT[role] || 'Admin', t, new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })]);
      return out(null);
    }
    case 'upload': {
      if (!open(p.status)) return out(null, 'Workspace is not open yet');
      d.files.push('poster_v' + (d.files.length + 1) + '.png'); return out('Sample file uploaded');
    }
    case 'submit': {
      const e = need('student'); if (e) return e;
      if (!['In Progress', 'Revision Requested'].includes(p.status)) return out(null, 'Nothing to submit right now');
      p.status = 'Submitted for Review'; return out('Submitted for review');
    }
    case 'revise': {
      const e = need('client'); if (e) return e;
      if (p.status !== 'Submitted for Review') return out(null, 'No submission to review');
      p.status = 'Revision Requested'; return out('Revision requested');
    }
    case 'approve': {
      const e = need('client'); if (e) return e;
      if (p.status !== 'Submitted for Review') return out(null, 'No submission to approve');
      p.status = 'Completed';
      d.invites.forEach(v => d.transactions.unshift({ id: d.seq++, title: `${p.title} (${NAMES[v.freelancerId]})`, amount: v.amount, fee: v.fee, status: 'Released' }));
      return out('Approved – payments released');
    }
    case 'reset-status': if (open(p.status)) p.status = 'In Progress'; return out(null);
    case 'review': {
      if (!(b.n >= 1 && b.n <= 5)) return out(null, 'Select a star rating');
      d.reviews[b.id] = { n: b.n, t: (b.t || '').trim() || 'No written feedback.', d: 'Just now' };
      return out('Review submitted');
    }
    case 'reset': reset(); return NextResponse.json({ state: db(), msg: 'Demo data reset' });
    default: return out(null, 'Unknown action');
  }
}
