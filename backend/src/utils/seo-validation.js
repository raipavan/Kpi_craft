'use strict';

const { errors } = require('@strapi/utils');
const { demoteBodyH1 } = require('./heading-hierarchy');

const { ValidationError } = errors;

function logSeoWarnings(strapi, label, data, seo) {
  if (!seo || typeof seo !== 'object') return;

  const title = typeof seo.seoTitle === 'string' ? seo.seoTitle.trim() : '';
  const description = typeof seo.seoDescription === 'string' ? seo.seoDescription.trim() : '';
  const h1 = typeof seo.h1Heading === 'string' && seo.h1Heading.trim()
    ? seo.h1Heading.trim()
    : (typeof data.title === 'string' ? data.title.trim() : '');
  const focusKeyword = typeof seo.focusKeyword === 'string' ? seo.focusKeyword.trim() : '';

  if (title.length > 60) {
    strapi.log.warn(`[SEO Audit] ${label}: seoTitle is ${title.length} chars (recommended <= 60).`);
  }
  if (description.length > 160) {
    strapi.log.warn(`[SEO Audit] ${label}: seoDescription is ${description.length} chars (recommended <= 160).`);
  }
  if (!seo.ogImage) {
    strapi.log.warn(`[SEO Audit] ${label}: social sharing image (seo.ogImage) is missing.`);
  }

  if (focusKeyword) {
    const kw = focusKeyword.toLowerCase();
    if (title && !title.toLowerCase().includes(kw)) {
      strapi.log.warn(`[SEO Audit] ${label}: focusKeyword "${focusKeyword}" missing from seoTitle.`);
    }
    if (description && !description.toLowerCase().includes(kw)) {
      strapi.log.warn(`[SEO Audit] ${label}: focusKeyword "${focusKeyword}" missing from seoDescription.`);
    }
    if (h1 && !h1.toLowerCase().includes(kw)) {
      strapi.log.warn(`[SEO Audit] ${label}: focusKeyword "${focusKeyword}" missing from H1 / title.`);
    }
  }
}

async function assertUniqueCanonicalUrl(strapi, uid, canonicalUrl, currentDocId, currentPageKey) {
  const normalized = canonicalUrl.trim().replace(/\/+$/, '');
  if (!normalized) return;

  const existingEntries = await strapi.documents(uid).findMany({
    populate: ['seo'],
    limit: 500,
  });

  if (!Array.isArray(existingEntries)) return;

  for (const entry of existingEntries) {
    if (currentDocId && entry.documentId === currentDocId) continue;
    if (currentPageKey && entry.pageKey === currentPageKey) continue;

    const entryCanonical = typeof entry?.seo?.canonicalUrl === 'string'
      ? entry.seo.canonicalUrl.trim().replace(/\/+$/, '')
      : '';

    if (entryCanonical && entryCanonical === normalized) {
      throw new ValidationError(
        `Duplicate canonicalUrl "${canonicalUrl}". Another entry already owns this canonical URL.`
      );
    }
  }
}

async function recordSlugRedirect(strapi, routePrefix, oldSlug, newSlug) {
  const fromPath = `${routePrefix}/${oldSlug}`;
  const toPath = `${routePrefix}/${newSlug}`;
  if (!oldSlug || !newSlug || fromPath === toPath) return;

  try {
    const redirectQuery = strapi.db.query('api::redirect.redirect');
    const existing = await redirectQuery.findOne({ where: { fromPath } });
    if (existing) {
      await redirectQuery.update({
        where: { id: existing.id },
        data: { toPath, statusCode: 301, active: true },
      });
    } else {
      await redirectQuery.create({
        data: { fromPath, toPath, statusCode: 301, active: true },
      });
    }
    strapi.log.info(`[SEO Redirect] Recorded 301 redirect ${fromPath} -> ${toPath}`);
  } catch (err) {
    strapi.log.warn(`[SEO Redirect] Failed to store redirect ${fromPath} -> ${toPath}: ${err.message}`);
  }
}

function createSeoLifecycles({ uid, bodyFields = [], routePrefix = null }) {
  const sanitizeBodyH1 = (data) => {
    for (const field of bodyFields) {
      if (typeof data[field] === 'string') {
        data[field] = demoteBodyH1(data[field]);
      }
    }
  };

  return {
    async beforeCreate(event) {
      const data = event?.params?.data;
      if (!data || typeof data !== 'object') return;

      sanitizeBodyH1(data);

      const seo = data.seo && typeof data.seo === 'object' ? data.seo : null;
      const label = data.slug || data.pageKey || data.title || uid;
      logSeoWarnings(strapi, label, data, seo);

      if (seo && typeof seo.canonicalUrl === 'string' && seo.canonicalUrl.trim()) {
        await assertUniqueCanonicalUrl(
          strapi,
          uid,
          seo.canonicalUrl,
          data.documentId || null,
          data.pageKey || null
        );
      }
    },

    async beforeUpdate(event) {
      const data = event?.params?.data;
      if (!data || typeof data !== 'object') return;

      sanitizeBodyH1(data);

      let existing = null;
      const where = event?.params?.where;
      if (where && Object.keys(where).length > 0) {
        try {
          existing = await strapi.db.query(uid).findOne({ where });
        } catch {
          existing = null;
        }
      }

      if (routePrefix && existing?.slug && typeof data.slug === 'string' && data.slug && existing.slug !== data.slug) {
        await recordSlugRedirect(strapi, routePrefix, existing.slug, data.slug);
      }

      const seo = data.seo && typeof data.seo === 'object' ? data.seo : null;
      const label = data.slug || existing?.slug || data.pageKey || existing?.pageKey || data.title || uid;
      logSeoWarnings(strapi, label, data, seo);

      if (seo && typeof seo.canonicalUrl === 'string' && seo.canonicalUrl.trim()) {
        await assertUniqueCanonicalUrl(
          strapi,
          uid,
          seo.canonicalUrl,
          existing?.documentId || data.documentId || null,
          data.pageKey || existing?.pageKey || null
        );
      }
    },
  };
}

module.exports = { createSeoLifecycles };
