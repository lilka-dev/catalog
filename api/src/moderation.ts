import { Hono, type MiddlewareHandler } from 'hono';
import type { AppEnv } from './env';
import {
    APP_SELECT,
    displayAuthor,
    ratingSummary,
    findApp,
    kindDir,
    latestApproved,
    readKind,
    readLicense,
    readLocalized,
    readSourcesUrl,
    serializeVersion,
    type AppRow,
    type LocalizedInput,
    type VersionRow,
} from './apps';
import {
    MATRIX,
    PERMISSIONS,
    ROLES,
    assignableRoles,
    effectiveRole,
    isStaff,
    outranks,
    requirePermission,
    requireStaff,
    roleChangeRefusal,
} from './permissions';
import { LOOSE_NAME_RE, VERSION_RE, dispatch, fail, parseJsonArray, readJson } from './util';
import { createVersion, deleteVersionFiles, objectKey, promoteVersion, readVersionForm } from './versions';
import { log, logStatement } from './log';

/* --------------------------------------------------------- moderators ------ */

export const moderation = new Hono<AppEnv>();

// Any staff role gets past here; every route then asks for its own permission
moderation.use('*', async (c, next) => {
    requireStaff(c);
    await next();
});

moderation.route('/log', log);

/** A whole number from the query string, clamped; anything else is the default. */
function queryInt(value: string | undefined, min: number, max: number, fallback: number): number {
    const n = Number.parseInt(value ?? '', 10);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}

/**
 * Versions in one state, a page at a time (`limit` up to 100, `offset`), with
 * the total for the pager. What waits for a human comes oldest first; decided
 * versions newest first, or the latest approvals would sit on the last page.
 */
moderation.get('/queue', async (c) => {
    requirePermission(c, 'review');
    const status = c.req.query('status') ?? 'pending_review';
    const allowed = ['pending_scan', 'pending_review', 'infected', 'rejected', 'approved'];
    if (!allowed.includes(status)) fail(400, `status must be one of ${allowed.join(', ')}`);
    const limit = queryInt(c.req.query('limit'), 1, 100, 100);
    // A huge offset would overflow SQLite's OFFSET into an internal error
    const offset = queryInt(c.req.query('offset'), 0, 1_000_000, 0);
    const order = status.startsWith('pending_') ? 'ASC' : 'DESC';
    const [count, rows] = await c.env.DB.batch<Record<string, unknown>>([
        c.env.DB.prepare(`SELECT COUNT(*) AS n FROM versions WHERE status = ?`).bind(status),
        c.env.DB.prepare(
            `SELECT v.*, a.slug, a.kind, a.name_uk, a.name_en, a.author, a.owner_id, u.login AS owner_login
               FROM versions v JOIN apps a ON a.id = v.app_id JOIN users u ON u.id = a.owner_id
              WHERE v.status = ? ORDER BY v.created_at ${order}, v.id ${order} LIMIT ? OFFSET ?`,
        ).bind(status, limit, offset),
    ]);
    const results = rows.results as unknown as (VersionRow & {
        slug: string;
        kind: string;
        name_uk: string | null;
        name_en: string | null;
        author: string | null;
        owner_id: number;
        owner_login: string;
    })[];
    // The version devices get now, so the reviewer sees what changed: one query
    const latest = await latestApproved(c.env, [...new Set(results.map((v) => v.app_id))]);
    return c.json({
        total: Number(count.results[0]?.n ?? 0),
        limit,
        offset,
        items: results.map((v) => ({
            app: {
                slug: v.slug,
                kind: v.kind,
                name: { uk: v.name_uk, en: v.name_en },
                author: displayAuthor(v),
                owner: v.owner_login,
                // Still with the catalog account: imported and not handed over yet
                unclaimed: v.owner_id === 0,
            },
            version: serializeVersion(c.env, v.slug, v, true),
            previous: (() => {
                const prev = latest.get(v.app_id);
                return prev && prev.id !== v.id ? serializeVersion(c.env, v.slug, prev, false) : null;
            })(),
        })),
    });
});

async function loadVersion(c: Parameters<MiddlewareHandler<AppEnv>>[0], id: string) {
    const row = await c.env.DB.prepare(
        `SELECT v.*, a.slug, a.status AS app_status, a.owner_id, u.login AS owner_login
           FROM versions v JOIN apps a ON a.id = v.app_id JOIN users u ON u.id = a.owner_id WHERE v.id = ?`,
    )
        .bind(Number(id))
        .first<VersionRow & { slug: string; app_status: string; owner_id: number; owner_login: string }>();
    if (!row) fail(404, 'version not found');
    return row;
}

/** Whose upload it is, for the log: the user's Details then show the reviews of their items. */
function ownerOf(row: { owner_id: number; owner_login: string }) {
    return { id: row.owner_id, login: row.owner_login };
}

moderation.post('/versions/:id/approve', async (c) => {
    const moderator = requirePermission(c, 'review');
    const version = await loadVersion(c, c.req.param('id'));
    // An unscanned or infected upload must never become public by a misclick
    if (version.status !== 'pending_review') fail(409, `version is ${version.status}, not pending_review`);
    const { note } = await readJson<{ note?: string }>(c).catch(() => ({ note: undefined }));

    // A hidden app stays hidden: approving a version is not a decision to republish it
    const promote = await promoteVersion(c.env, version);
    await c.env.DB.batch([
        c.env.DB.prepare(
            `UPDATE versions SET status = 'approved', approved_at = datetime('now'), reviewed_by = ?, review_note = ?
              WHERE id = ?`,
        ).bind(moderator.id, note ?? null, version.id),
        promote.statement,
        logStatement(c.env, moderator, {
            action: 'version.approve',
            app: version,
            user: ownerOf(version),
            version,
            detail: { ...(note ? { note } : {}), ...(promote.latest ? {} : { latest: false }) },
        }),
    ]);
    // Also when an older version was approved: it joins versions.json
    c.executionCtx.waitUntil(dispatch(c.env, c.env.CATALOG_REPO, 'api-sync', { slug: version.slug }));
    return c.json({ ok: true, latest: promote.latest });
});

moderation.post('/versions/:id/reject', async (c) => {
    const moderator = requirePermission(c, 'review');
    const version = await loadVersion(c, c.req.param('id'));
    if (version.status === 'approved') fail(409, 'version is already approved; hide the app instead');
    const { note } = await readJson<{ note?: unknown }>(c);
    if (typeof note !== 'string' || !note.trim()) fail(400, 'note with the reason is required');
    await c.env.DB.batch([
        c.env.DB.prepare(`UPDATE versions SET status = 'rejected', reviewed_by = ?, review_note = ? WHERE id = ?`).bind(
            moderator.id,
            note.trim(),
            version.id,
        ),
        // The row goes if the author uploads this number again; the reason stays here
        logStatement(c.env, moderator, {
            action: 'version.reject',
            app: version,
            user: ownerOf(version),
            version,
            detail: { note: note.trim() },
        }),
    ]);
    // The row keeps the reason for the author; the files are never served
    // again, and keeping them would let rejected re-uploads fill the bucket.
    // Awaited: an upload of the same number again reuses the folder
    await deleteVersionFiles(c.env, version.storage_prefix);
    return c.json({ ok: true });
});

/**
 * A moderator fixes the text of a version (Keira version, changelogs) rather
 * than rejecting it over a typo. The files stay exactly as they were scanned.
 * Rejected and infected versions have no files left: the author uploads again.
 */
moderation.patch('/versions/:id', async (c) => {
    const moderator = requirePermission(c, 'review');
    const version = await loadVersion(c, c.req.param('id'));
    if (version.status === 'rejected' || version.status === 'infected') {
        fail(409, `version is ${version.status}; the author can upload it again`);
    }
    const body = await readJson<{ keira_version?: unknown; changelog?: unknown; changelog_en?: unknown }>(c);
    const sets: string[] = [];
    const params: unknown[] = [];
    if (body.keira_version !== undefined) {
        // Mods are printed parts: they run on no Keira version
        if (!version.entry_type) fail(400, 'mods have no Keira version');
        if (typeof body.keira_version !== 'string' || !VERSION_RE.test(body.keira_version.trim())) {
            fail(400, 'keira_version must look like 1.0.0');
        }
        sets.push('keira_version = ?');
        params.push(body.keira_version.trim());
    }
    for (const key of ['changelog', 'changelog_en'] as const) {
        const value = body[key];
        if (value === undefined) continue;
        if (value !== null && (typeof value !== 'string' || value.length > 20000)) {
            fail(400, `${key} must be text up to 20000 characters, or null`);
        }
        sets.push(`${key} = ?`);
        params.push(typeof value === 'string' && value.trim() ? value.trim() : null);
    }
    if (!sets.length) fail(400, 'nothing to update');
    // The log names the fields, not the old text: the version row has the new one
    const fields = sets.map((set) => set.split(' ')[0]);
    await c.env.DB.batch([
        c.env.DB.prepare(`UPDATE versions SET ${sets.join(', ')} WHERE id = ?`).bind(...params, version.id),
        logStatement(c.env, moderator, {
            action: 'version.edit',
            app: version,
            user: ownerOf(version),
            version,
            detail: { fields },
        }),
    ]);
    // The device mirror serves approved versions; it has to pick this up
    if (version.status === 'approved' && version.app_status === 'published') {
        c.executionCtx.waitUntil(dispatch(c.env, c.env.CATALOG_REPO, 'api-sync', { slug: version.slug }));
    }
    return c.json({ ok: true });
});

/** Open reports, or with ?slug= every report on that item, resolved ones included. */
moderation.get('/reports', async (c) => {
    requirePermission(c, 'reports');
    const slug = c.req.query('slug');
    const { results } = await (slug
        ? c.env.DB.prepare(
              `SELECT r.id, r.reason, r.resolved, r.created_at, a.slug, u.login AS reporter
                 FROM reports r JOIN apps a ON a.id = r.app_id JOIN users u ON u.id = r.user_id
                WHERE a.slug = ? ORDER BY r.id DESC LIMIT 100`,
          ).bind(slug)
        : c.env.DB.prepare(
              `SELECT r.id, r.reason, r.resolved, r.created_at, a.slug, u.login AS reporter
                 FROM reports r JOIN apps a ON a.id = r.app_id JOIN users u ON u.id = r.user_id
                WHERE r.resolved = 0 ORDER BY r.created_at ASC LIMIT 100`,
          )
    ).all();
    return c.json({ items: results });
});

moderation.post('/reports/:id/resolve', async (c) => {
    const moderator = requirePermission(c, 'reports');
    const report = await c.env.DB.prepare(
        `SELECT r.id, r.reason, r.resolved, a.slug, u.id AS reporter_id, u.login AS reporter
           FROM reports r JOIN apps a ON a.id = r.app_id JOIN users u ON u.id = r.user_id WHERE r.id = ?`,
    )
        .bind(Number(c.req.param('id')))
        .first<{ id: number; reason: string; resolved: number; slug: string; reporter_id: number; reporter: string }>();
    if (!report) fail(404, 'report not found');
    if (report.resolved) return c.json({ ok: true });
    await c.env.DB.batch([
        c.env.DB.prepare(`UPDATE reports SET resolved = 1 WHERE id = ?`).bind(report.id),
        logStatement(c.env, moderator, {
            action: 'report.resolve',
            app: report,
            user: { id: report.reporter_id, login: report.reporter },
            detail: { reason: report.reason.slice(0, 300) },
        }),
    ]);
    return c.json({ ok: true });
});

/**
 * Everyone who has signed in, for the Users tab and the owner selector.
 * One query with the item counts; the catalog has a few hundred users at most.
 */
moderation.get('/users', async (c) => {
    requirePermission(c, 'users.view');
    const { results } = await c.env.DB.prepare(
        `SELECT u.id, u.login, u.name, u.avatar_url, u.role, st.role AS staff_role, u.created_at, u.trusted,
                u.mod_note IS NOT NULL AS has_note,
                (SELECT COUNT(*) FROM apps a WHERE a.owner_id = u.id) AS items
           FROM users u LEFT JOIN staff st ON st.user_id = u.id
          ORDER BY u.id = 0 DESC, u.login COLLATE NOCASE ASC LIMIT 1000`,
    ).all<{
        id: number;
        login: string;
        name: string | null;
        avatar_url: string | null;
        role: string;
        staff_role: string | null;
        created_at: string;
        trusted: number;
        has_note: number;
        items: number;
    }>();
    return c.json({
        items: results.map(({ staff_role, ...u }) => ({
            ...u,
            role: effectiveRole(u.role, staff_role),
            trusted: !!u.trusted,
            has_note: !!u.has_note,
            // The catalog account is not a person: it holds imports until handed over
            system: u.id === 0,
        })),
    });
});

/**
 * Every item with its owner, drafts and hidden ones included, for the All
 * items tab: one query, the counts as subqueries over indexed columns.
 */
moderation.get('/apps', async (c) => {
    requirePermission(c, 'items.edit');
    const { results } = await c.env.DB.prepare(
        `SELECT a.slug, a.kind, a.status, a.author, a.name_uk, a.name_en, a.owner_id, a.created_at, a.updated_at,
                u.login AS owner_login, cb.login AS creator_login,
                (SELECT COUNT(*) FROM versions v WHERE v.app_id = a.id) AS versions,
                (SELECT COUNT(*) FROM versions v WHERE v.app_id = a.id
                    AND v.status IN ('pending_scan', 'pending_review')) AS pending,
                (SELECT COUNT(*) FROM ratings r WHERE r.app_id = a.id) AS rating_count,
                (SELECT AVG(stars) FROM ratings r WHERE r.app_id = a.id) AS rating_avg,
                (SELECT COUNT(*) FROM reports p WHERE p.app_id = a.id AND p.resolved = 0) AS open_reports
           FROM apps a JOIN users u ON u.id = a.owner_id LEFT JOIN users cb ON cb.id = a.created_by
          ORDER BY a.kind, a.slug LIMIT 2000`,
    ).all<{
        slug: string;
        kind: string;
        status: string;
        author: string | null;
        name_uk: string | null;
        name_en: string | null;
        owner_id: number;
        created_at: string;
        updated_at: string;
        owner_login: string;
        creator_login: string | null;
        versions: number;
        pending: number;
        rating_count: number;
        rating_avg: number | null;
        open_reports: number;
    }>();
    return c.json({
        items: results.map((a) => ({
            slug: a.slug,
            kind: a.kind,
            status: a.status,
            name: { uk: a.name_uk, en: a.name_en },
            author: displayAuthor(a),
            author_line: a.author,
            owner: a.owner_login,
            unclaimed: a.owner_id === 0,
            // null: made by the import
            created_by: a.creator_login,
            created_at: a.created_at,
            updated_at: a.updated_at,
            versions: a.versions,
            pending: a.pending,
            rating: ratingSummary(a.rating_count, a.rating_avg === null ? null : a.rating_avg * a.rating_count),
            open_reports: a.open_reports,
        })),
    });
});

/**
 * Deletes an item for good: its versions, ratings and reports (cascade) and
 * every file in R2. For spam and mistakes; hiding is the reversible option.
 * The body must repeat the slug, so a stray request cannot delete anything.
 */
moderation.delete('/apps/:slug', async (c) => {
    const admin = requirePermission(c, 'items.delete');
    const slug = c.req.param('slug');
    const { confirm } = await readJson<{ confirm?: unknown }>(c).catch(() => ({ confirm: undefined }));
    if (confirm !== slug) fail(400, 'confirm must repeat the slug');
    const app = await findApp(c.env, slug);
    if (!app) fail(404, 'app not found');
    const { results } = await c.env.DB.prepare(`SELECT storage_prefix FROM versions WHERE app_id = ?`)
        .bind(app.id)
        .all<{ storage_prefix: string }>();
    await c.env.DB.batch([
        // latest_version_id points into versions; clear it before the cascade
        c.env.DB.prepare(`UPDATE apps SET latest_version_id = NULL WHERE id = ?`).bind(app.id),
        c.env.DB.prepare(`DELETE FROM apps WHERE id = ?`).bind(app.id),
        logStatement(c.env, admin, {
            action: 'item.delete',
            app,
            user: app.owner_id ? { id: app.owner_id, login: app.owner_login } : null,
            detail: { kind: app.kind, status: app.status, versions: results.length },
        }),
    ]);
    c.executionCtx.waitUntil(
        (async () => {
            for (const v of results) await deleteVersionFiles(c.env, v.storage_prefix);
        })(),
    );
    if (app.status === 'published') c.executionCtx.waitUntil(dispatch(c.env, c.env.CATALOG_REPO, 'api-sync', {}));
    return c.json({ ok: true });
});

/** A user by login, with the role they act with and, for staff, who granted it. */
async function findUser(c: Parameters<MiddlewareHandler<AppEnv>>[0]) {
    const row = await c.env.DB.prepare(
        `SELECT u.id, u.login, u.name, u.avatar_url, u.role, u.created_at, u.bio, u.blog, u.location, u.company,
                u.trusted, u.mod_note, st.role AS staff_role, st.granted_at AS role_granted_at,
                g.login AS role_granted_by
           FROM users u LEFT JOIN staff st ON st.user_id = u.id LEFT JOIN users g ON g.id = st.granted_by
          WHERE u.login = ? COLLATE NOCASE`,
    )
        .bind(c.req.param('login'))
        .first<{
            id: number;
            login: string;
            name: string | null;
            avatar_url: string | null;
            role: string;
            created_at: string;
            bio: string | null;
            blog: string | null;
            location: string | null;
            company: string | null;
            trusted: number;
            mod_note: string | null;
            staff_role: string | null;
            role_granted_at: string | null;
            role_granted_by: string | null;
        }>();
    if (!row) fail(404, 'user not found');
    const { staff_role, ...user } = row;
    return { ...user, role: effectiveRole(user.role, staff_role) };
}

/** Everything about one user for the Users tab, in one batch of indexed queries. */
moderation.get('/users/:login', async (c) => {
    requirePermission(c, 'users.view');
    const user = await findUser(c);
    const [items, stats, reports] = await c.env.DB.batch<Record<string, unknown>>([
        c.env.DB.prepare(
            `SELECT a.slug, a.kind, a.status, a.name_uk, a.name_en, a.created_at, a.created_by = a.owner_id AS own
               FROM apps a WHERE a.owner_id = ? ORDER BY a.created_at DESC LIMIT 500`,
        ).bind(user.id),
        c.env.DB.prepare(
            `SELECT (SELECT COUNT(*) FROM apps WHERE created_by = ?1) AS created,
                    (SELECT COUNT(*) FROM apps WHERE created_by = ?1 AND created_at > datetime('now', '-1 day')) AS created_today,
                    (SELECT COUNT(*) FROM ratings WHERE user_id = ?1) AS ratings,
                    (SELECT COUNT(*) FROM sessions WHERE user_id = ?1 AND expires_at > datetime('now')) AS sessions,
                    -- Sessions last 30 days from sign-in
                    (SELECT datetime(MAX(expires_at), '-30 days') FROM sessions WHERE user_id = ?1) AS last_sign_in`,
        ).bind(user.id),
        c.env.DB.prepare(
            `SELECT r.id, r.reason, r.resolved, r.created_at, a.slug
               FROM reports r JOIN apps a ON a.id = r.app_id WHERE r.user_id = ? ORDER BY r.id DESC LIMIT 50`,
        ).bind(user.id),
    ]);
    return c.json({
        user: { ...user, trusted: !!user.trusted, system: user.id === 0 },
        stats: stats.results[0],
        items: items.results.map((a) => ({
            slug: a.slug,
            kind: a.kind,
            status: a.status,
            name: { uk: a.name_uk, en: a.name_en },
            created_at: a.created_at,
            // false: handed over to them (an import, or another user's item)
            own: !!a.own,
        })),
        reports: reports.results,
    });
});

/** What moderators may change about a user; the profile itself comes from GitHub at every sign-in. */
moderation.patch('/users/:login', async (c) => {
    const actor = requirePermission(c, 'users.manage');
    const user = await findUser(c);
    const body = await readJson<{ trusted?: unknown; note?: unknown }>(c);
    const sets: string[] = [];
    const params: unknown[] = [];
    const entries: D1PreparedStatement[] = [];
    const target = { id: user.id, login: user.login };
    if (body.trusted !== undefined) {
        if (typeof body.trusted !== 'boolean') fail(400, 'trusted must be true or false');
        if (user.id === 0) fail(409, 'the catalog account is not a person');
        sets.push('trusted = ?');
        params.push(body.trusted ? 1 : 0);
        if (body.trusted !== !!user.trusted) {
            entries.push(logStatement(c.env, actor, { action: 'user.trust', user: target, detail: { trusted: body.trusted } }));
        }
    }
    if (body.note !== undefined) {
        if (body.note !== null && (typeof body.note !== 'string' || body.note.length > 2000)) {
            fail(400, 'note must be text up to 2000 characters, or null');
        }
        const note = typeof body.note === 'string' && body.note.trim() ? body.note.trim() : null;
        sets.push('mod_note = ?');
        params.push(note);
        // That it changed, not the text: the note stays on the user's page
        if (note !== user.mod_note) entries.push(logStatement(c.env, actor, { action: 'user.note', user: target }));
    }
    if (!sets.length) fail(400, 'nothing to update');
    await c.env.DB.batch([
        c.env.DB.prepare(`UPDATE users SET ${sets.join(', ')} WHERE id = ?`).bind(...params, user.id),
        ...entries,
    ]);
    return c.json({ ok: true });
});

/** Ends every session of the user, e.g. after a leaked token. They can sign in again. */
moderation.post('/users/:login/sign-out', async (c) => {
    const actor = requirePermission(c, 'users.manage');
    const user = await findUser(c);
    if (user.id !== actor.id && isStaff(user.role) && !outranks(actor, user.role)) {
        fail(403, 'only someone with a higher role can do this to them');
    }
    const result = await c.env.DB.prepare(`DELETE FROM sessions WHERE user_id = ?`).bind(user.id).run();
    const sessions = result.meta.changes ?? 0;
    await logStatement(c.env, actor, { action: 'user.sign_out', user, detail: { sessions } }).run();
    return c.json({ ok: true, sessions });
});

/** Removes every rating the user gave, e.g. a brigade; the averages follow with the next mirror run. */
moderation.delete('/users/:login/ratings', async (c) => {
    const actor = requirePermission(c, 'users.manage');
    const user = await findUser(c);
    if (user.id !== actor.id && isStaff(user.role) && !outranks(actor, user.role)) {
        fail(403, 'only someone with a higher role can do this to them');
    }
    const result = await c.env.DB.prepare(`DELETE FROM ratings WHERE user_id = ?`).bind(user.id).run();
    const ratings = result.meta.changes ?? 0;
    await logStatement(c.env, actor, { action: 'user.ratings', user, detail: { ratings } }).run();
    return c.json({ ok: true, ratings });
});

/** A ban also hides every app of the user, drops their ratings and ends their sessions. */
moderation.post('/users/:login/ban', async (c) => {
    const actor = requirePermission(c, 'users.ban');
    const user = await findUser(c);
    // Banning the catalog account would hide every imported app at once
    if (user.id === 0) fail(409, 'the catalog account owns imported apps and cannot be banned');
    // A ban is not a way around the role rules: whoever may take the role away does that first
    if (isStaff(user.role)) fail(409, `take the ${user.role} role away first (Roles)`);
    if (user.role === 'banned') return c.json({ ok: true });
    // mod_hidden is left as it is: an item a moderator hid stays theirs to bring back after an unban
    const [, hidden] = await c.env.DB.batch([
        c.env.DB.prepare(`UPDATE users SET role = 'banned' WHERE id = ?`).bind(user.id),
        c.env.DB.prepare(`UPDATE apps SET status = 'hidden', updated_at = datetime('now') WHERE owner_id = ? AND status != 'hidden'`).bind(
            user.id,
        ),
        c.env.DB.prepare(`DELETE FROM ratings WHERE user_id = ?`).bind(user.id),
        c.env.DB.prepare(`DELETE FROM sessions WHERE user_id = ?`).bind(user.id),
    ]);
    await logStatement(c.env, actor, { action: 'user.ban', user, detail: { hidden: hidden.meta.changes ?? 0 } }).run();
    c.executionCtx.waitUntil(dispatch(c.env, c.env.CATALOG_REPO, 'api-sync', {}));
    return c.json({ ok: true });
});

moderation.post('/users/:login/unban', async (c) => {
    const actor = requirePermission(c, 'users.ban');
    const user = await findUser(c);
    if (user.role !== 'banned') return c.json({ ok: true });
    await c.env.DB.batch([
        c.env.DB.prepare(`UPDATE users SET role = 'user' WHERE id = ? AND role = 'banned'`).bind(user.id),
        logStatement(c.env, actor, { action: 'user.unban', user }),
    ]);
    return c.json({ ok: true });
});

/**
 * The permission matrix, the staff with who granted each role, and the roles
 * the viewer may grant: everything the Roles tab shows, in one request.
 */
moderation.get('/roles', async (c) => {
    const viewer = requireStaff(c);
    const { results } = await c.env.DB.prepare(
        `SELECT u.id, u.login, u.name, u.avatar_url, st.role, st.granted_at, g.login AS granted_by
           FROM staff st JOIN users u ON u.id = st.user_id LEFT JOIN users g ON g.id = st.granted_by
          ORDER BY CASE st.role WHEN 'main_admin' THEN 0 WHEN 'admin' THEN 1 ELSE 2 END, u.login COLLATE NOCASE ASC`,
    ).all();
    return c.json({
        roles: ROLES,
        permissions: PERMISSIONS,
        matrix: MATRIX,
        assignable: assignableRoles(viewer),
        staff: results,
    });
});

/**
 * Grants a staff role or takes it back: `{ "role": "main_admin" | "admin" | "moderator" | "user" }`.
 * The rules are in permissions.ts (roleChangeRefusal); it applies at the
 * user's next request.
 */
moderation.put('/users/:login/role', async (c) => {
    const actor = requireStaff(c);
    const user = await findUser(c);
    const { role } = await readJson<{ role?: unknown }>(c);
    const refusal = roleChangeRefusal(actor, user, role);
    if (refusal) fail(refusal.status, refusal.message);
    if (role === user.role) return c.json({ ok: true, role });
    await c.env.DB.batch([
        logStatement(c.env, actor, { action: 'user.role', user, detail: { from: user.role, to: role } }),
        role === 'user'
            ? c.env.DB.prepare(`DELETE FROM staff WHERE user_id = ?`).bind(user.id)
            : c.env.DB.prepare(
                  `INSERT INTO staff (user_id, role, granted_by) VALUES (?1, ?2, ?3)
                   ON CONFLICT (user_id) DO UPDATE SET
                       role = excluded.role, granted_by = excluded.granted_by, granted_at = datetime('now')`,
              ).bind(user.id, role, actor.id),
        // users.role = 'moderator' from before migration 0009 would otherwise only go at their next sign-in
        c.env.DB.prepare(`UPDATE users SET role = 'user' WHERE id = ? AND role = 'moderator'`).bind(user.id),
    ]);
    return c.json({ ok: true, role });
});

/**
 * One-time import of an app from the old catalog repo (scripts/import_catalog.py).
 *
 * Multipart: `meta` (JSON with slug, kind, author, name, short_description,
 * description, changelog, sources, license) plus the usual version fields and
 * files. The app belongs to the catalog account and keeps its historic folder
 * name and author line. It skips the moderator after a clean scan: these apps
 * were already reviewed as pull requests.
 */
moderation.post('/import', async (c) => {
    const admin = requirePermission(c, 'items.import');
    let form: FormData;
    try {
        form = await c.req.formData();
    } catch {
        fail(400, 'body must be multipart/form-data');
    }
    const rawMeta = form.get('meta');
    if (typeof rawMeta !== 'string') fail(400, 'meta is required');
    let meta: {
        slug?: unknown;
        kind?: unknown;
        author?: unknown;
        name?: LocalizedInput;
        short_description?: LocalizedInput;
        description?: LocalizedInput;
        changelog?: LocalizedInput;
        files?: unknown;
        sources?: { type?: unknown; origin?: unknown };
        license?: unknown;
    };
    try {
        meta = JSON.parse(rawMeta);
    } catch {
        fail(400, 'meta must be JSON');
    }

    if (typeof meta.slug !== 'string' || !LOOSE_NAME_RE.test(meta.slug)) fail(400, 'meta.slug is not a valid folder name');
    const kind = readKind(meta.kind);
    if (typeof meta.author !== 'string' || !meta.author.trim()) fail(400, 'meta.author is required');
    const exact = { trim: false };
    const name = readLocalized(meta.name, 'name', 200, exact);
    const short = readLocalized(meta.short_description, 'short_description', 1000, exact);
    const description = readLocalized(meta.description, 'description', 100000, exact);
    const changelog = readLocalized(meta.changelog, 'changelog', 100000, exact);
    if (!name.uk && !name.en) fail(400, 'name is required');
    if (!short.uk && !short.en) fail(400, 'short_description is required');
    const sourcesUrl = readSourcesUrl(meta.sources?.origin, { strict: false });
    const sourcesType = typeof meta.sources?.type === 'string' ? meta.sources.type : 'url';
    const license = readLicense(meta.license);

    const existing = await findApp(c.env, meta.slug);
    if (existing) {
        // Re-running the import replaces earlier imports, never someone's own app
        if (c.req.query('replace') === undefined || existing.owner_id !== 0) fail(409, `${meta.slug} already exists`);
        const { results } = await c.env.DB.prepare(`SELECT storage_prefix FROM versions WHERE app_id = ?`)
            .bind(existing.id)
            .all<{ storage_prefix: string }>();
        for (const v of results) await deleteVersionFiles(c.env, v.storage_prefix);
        await c.env.DB.prepare(`DELETE FROM apps WHERE id = ?`).bind(existing.id).run();
    }

    const version = readVersionForm(form, kind);
    // The form's changelog field is single-language; the manifest's map wins
    version.changelog = changelog.uk ?? changelog.en ?? version.changelog;

    const app = await c.env.DB.prepare(
        `INSERT INTO apps (slug, owner_id, kind, author, name_uk, name_en, short_uk, short_en,
                           description_uk, description_en, sources_type, sources_url, license)
         VALUES (?, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
    )
        .bind(
            meta.slug,
            kind,
            meta.author.trim(),
            name.uk,
            name.en,
            short.uk,
            short.en,
            description.uk,
            description.en,
            sourcesType,
            sourcesUrl,
            license,
        )
        .first<{ id: number }>();

    let versionId: number;
    try {
        versionId = await createVersion(c.env, { id: app!.id, slug: meta.slug }, version, { imported: true });
    } catch (error) {
        await c.env.DB.prepare(`DELETE FROM apps WHERE id = ?`).bind(app!.id).run();
        throw error;
    }
    // Only entries that describe an uploaded file are kept
    const names = new Set(version.files.map((f) => f.name));
    const filesMeta = Array.isArray(meta.files)
        ? meta.files.filter(
              (entry): entry is Record<string, unknown> =>
                  !!entry && typeof entry === 'object' && names.has((entry as { location?: unknown }).location as string),
          )
        : [];
    await c.env.DB.batch([
        c.env.DB.prepare(`UPDATE versions SET changelog_en = ?, files_meta = ? WHERE id = ?`).bind(
            changelog.uk && changelog.en ? changelog.en : null,
            filesMeta.length ? JSON.stringify(filesMeta) : null,
            versionId,
        ),
        logStatement(c.env, admin, {
            action: 'item.import',
            app: { slug: meta.slug },
            version: { id: versionId, version: version.version },
            detail: existing ? { replaced: true } : null,
        }),
    ]);
    c.executionCtx.waitUntil(dispatch(c.env, c.env.SCAN_REPO, 'scan-version', { version_id: versionId }));
    return c.json({ slug: meta.slug, version_id: versionId }, 201);
});

/* ------------------------------------------------------------ processor ------ */

/**
 * Endpoints for the processing workflow in GitHub Actions (scripts/process.py).
 *
 * It scans every file with ClamAV and, when clean, makes what the catalog
 * serves next to the uploads: compressed images, the 64x64 RGB565 icon_min for
 * Keira, package.zip, and the checksum/scan record shown on the website. That
 * needs Pillow and ClamAV, which a Worker cannot run.
 *
 * The workflow authenticates with a shared secret rather than a user session:
 * it is a machine, and it needs files that no user may see yet.
 */
export const scan = new Hono<AppEnv>();

// The secret is checked in index.ts, before anything else runs

scan.get('/pending', async (c) => {
    const { results } = await c.env.DB.prepare(
        `SELECT id FROM versions WHERE status = 'pending_scan' ORDER BY id ASC LIMIT 100`,
    ).all<{ id: number }>();
    return c.json({ ids: results.map((r) => r.id) });
});

function versionFileNames(v: VersionRow): string[] {
    const names = [
        ...(v.entry_file ? [v.entry_file] : []),
        ...parseJsonArray<string>(v.files),
        ...(v.icon ? [v.icon] : []),
        ...parseJsonArray<string>(v.screenshots),
    ];
    return [...new Set(names)];
}

/** Everything the processor needs, including the metadata that goes into package.zip's manifest.yml. */
scan.get('/versions/:id', async (c) => {
    const version = await loadVersion(c, c.req.param('id'));
    const app = await c.env.DB.prepare(`${APP_SELECT} WHERE a.id = ?`).bind(version.app_id).first<AppRow>();
    const base = c.env.PUBLIC_URL.replace(/\/$/, '');
    const loc = (uk: string | null, en: string | null) => ({ ...(uk ? { uk } : {}), ...(en ? { en } : {}) });
    return c.json({
        id: version.id,
        status: version.status,
        app: {
            slug: app!.slug,
            kind: app!.kind,
            dir: kindDir(app!.kind),
            author: displayAuthor(app!),
            name: loc(app!.name_uk, app!.name_en),
            short_description: loc(app!.short_uk, app!.short_en),
            description: loc(app!.description_uk, app!.description_en),
            sources: { type: app!.sources_type ?? 'url', location: { origin: app!.sources_url } },
            license: app!.license,
        },
        version: {
            version: version.version,
            keira_version: version.keira_version,
            entry_type: version.entry_type,
            entry: version.entry_file,
            files: parseJsonArray<string>(version.files),
            icon: version.icon,
            screenshots: parseJsonArray<string>(version.screenshots),
            changelog: loc(version.changelog, version.changelog_en),
        },
        files: versionFileNames(version).map((name) => ({
            name,
            url: `${base}/scan/files/${version.id}/${encodeURIComponent(name)}`,
        })),
    });
});

scan.get('/files/:id/:name', async (c) => {
    const version = await loadVersion(c, c.req.param('id'));
    const object = await c.env.FILES.get(objectKey(version, c.req.param('name')));
    if (!object) fail(404, 'file not found');
    return new Response(object.body, { headers: { 'Content-Type': 'application/octet-stream' } });
});

/**
 * The verdict. Multipart:
 *   result: clean | infected, detail
 *   security: JSON record (build.py's format), icon_min / package: generated file names
 *   artifact: files to store — replacements for compressed images, icon_min, package.zip
 */
scan.post('/versions/:id', async (c) => {
    const version = await loadVersion(c, c.req.param('id'));
    let form: FormData;
    try {
        form = await c.req.formData();
    } catch {
        fail(400, 'body must be multipart/form-data');
    }
    const field = (key: string) => {
        const value = form.get(key);
        return typeof value === 'string' && value ? value : null;
    };
    const result = field('result');
    if (result !== 'clean' && result !== 'infected') fail(400, 'result must be clean or infected');
    // Only the first verdict counts; a replayed "clean" cannot undo "infected"
    if (version.status !== 'pending_scan') fail(409, `version is ${version.status}`);
    const detail = field('detail')?.slice(0, 4000) ?? null;

    if (result === 'infected') {
        await c.env.DB.prepare(`UPDATE versions SET status = 'infected', scan_detail = ?, processed_at = datetime('now') WHERE id = ?`)
            .bind(detail, version.id)
            .run();
        // Malware is not kept around, not even privately
        await deleteVersionFiles(c.env, version.storage_prefix);
        return c.json({ ok: true, status: 'infected' });
    }

    const iconMin = field('icon_min');
    const pkg = field('package');
    const security = field('security');
    if (security) {
        try {
            JSON.parse(security);
        } catch {
            fail(400, 'security must be JSON');
        }
    }
    // The processor may only replace this version's files and add the two it generates
    const allowed = new Set([...versionFileNames(version), ...(iconMin ? [iconMin] : []), ...(pkg ? [pkg] : [])]);
    for (const item of form.getAll('artifact')) {
        if (typeof item === 'string') continue;
        if (!allowed.has(item.name)) fail(400, `unexpected artifact "${item.name}"`);
        await c.env.FILES.put(objectKey(version, item.name), await item.arrayBuffer());
    }

    const status = version.auto_approve ? 'approved' : 'pending_review';
    const statements = [
        c.env.DB.prepare(
            `UPDATE versions SET status = ?, scan_detail = ?, icon_min = ?, package = ?, security = ?,
                                 processed_at = datetime('now'),
                                 approved_at = CASE WHEN ? = 'approved' THEN datetime('now') ELSE approved_at END
              WHERE id = ?`,
        ).bind(status, detail, iconMin, pkg, security, status, version.id),
    ];
    if (status === 'approved') statements.push((await promoteVersion(c.env, version)).statement);
    await c.env.DB.batch(statements);
    if (status === 'approved') {
        c.executionCtx.waitUntil(dispatch(c.env, c.env.CATALOG_REPO, 'api-sync', { slug: version.slug }));
    }
    return c.json({ ok: true, status });
});
