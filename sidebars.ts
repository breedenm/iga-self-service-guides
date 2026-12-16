import type { SidebarsConfig, SidebarItemConfig } from '@docusaurus/plugin-content-docs';
import { existsSync } from 'node:fs';

/**
 * Four sidebars: the user guide (with Getting started), the admin guide, reference, and the demo.
 * DRAFT=1 drops pages that aren't written yet, so a half-finished guide still builds.
 */
const DRAFT = !!process.env.DRAFT;
const has = (id: string) => existsSync(`docs/${id}.md`) || existsSync(`docs/${id}.mdx`);

type Item = string | { label: string; items: Item[]; link?: string };
const build = (items: Item[]): SidebarItemConfig[] =>
  items.flatMap((it): SidebarItemConfig[] => {
    if (typeof it === 'string') return !DRAFT || has(it) ? [it] : [];
    const children = build(it.items);
    const link = it.link && (!DRAFT || has(it.link)) ? { type: 'doc' as const, id: it.link } : undefined;
    if (!children.length && !link) return [];
    return [{ type: 'category', label: it.label, collapsed: false, items: children, ...(link ? { link } : {}) }];
  });

const structure: Record<string, Item[]> = {
  userGuide: [
    'index',
    { label: 'Getting started', items: ['getting-started/sign-in', 'getting-started/home', 'getting-started/help', 'getting-started/finding-your-way'] },
    { label: 'Request access', items: ['user/request-access/find', 'user/request-access/request', 'user/request-access/cart', 'user/request-access/on-behalf'] },
    'user/my-access',
    'user/my-requests',
    { label: 'Approvals', items: ['user/approvals/approve-a-request', 'user/approvals/approve-a-batch', 'user/approvals/daily-summary'] },
    { label: 'Access reviews', items: ['user/reviews/review-access', 'user/reviews/check-flag', 'user/reviews/mover-reviews', 'user/reviews/deadlines'] },
    'user/out-of-office',
    'user/app-owners',
    'user/emails',
  ],
  adminGuide: [
    'admin/index',
    { label: 'Admin basics', items: ['admin/basics/roles-and-permissions', 'admin/basics/guardrails', 'admin/basics/pending-changes', 'admin/basics/step-up'] },
    { label: 'Directory', items: ['admin/directory/find-users', 'admin/directory/user-page', 'admin/directory/assign-and-revoke', 'admin/directory/roles-and-approvers', 'admin/directory/out-of-office-for-others'] },
    { label: 'Applications', items: ['admin/applications/manage-applications', 'admin/applications/application-page'] },
    { label: 'Entitlements', items: ['admin/entitlements/manage-entitlements', 'admin/entitlements/approval-chains', 'admin/entitlements/eligibility', 'admin/entitlements/entitlement-page', 'admin/entitlements/iga-roles'] },
    'admin/birthright-rules',
    'admin/sod-policies',
    { label: 'Review schedule', items: ['admin/review-schedule/schedules', 'admin/review-schedule/authority-and-birthright', 'admin/review-schedule/overdue', 'admin/review-schedule/run-reviews'] },
    { label: 'Leavers and movers', items: ['admin/leavers/leaver-policy', 'admin/leavers/movers', 'admin/leavers/legal-holds'] },
    'admin/ad-drift',
    { label: 'AD connection', items: ['admin/ad-connection/connection', 'admin/ad-connection/attributes', 'admin/ad-connection/custom-attributes', 'admin/ad-connection/write-scope', 'admin/ad-connection/sync'] },
    { label: 'Sign-in', items: ['admin/sign-in/entra-id', 'admin/sign-in/sessions-and-mfa', 'admin/sign-in/break-glass'] },
    'admin/email',
    'admin/branding',
    'admin/audit-log',
  ],
  reference: ['reference/glossary', 'reference/permissions', 'reference/email-notifications', 'reference/audit-actions'],
  demo: ['demo/index', 'demo/personas', 'demo/clock-and-simulations', 'demo/reset'],
};

const sidebars: SidebarsConfig = Object.fromEntries(
  Object.entries(structure).map(([k, v]) => [k, build(v)]).filter(([, v]) => (v as unknown[]).length),
);
export default sidebars;
