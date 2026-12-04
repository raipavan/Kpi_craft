'use strict';

/**
 * Enforces single-H1 heading hierarchy in Strapi body fields:
 * the entry's title / seo.h1Heading is the sole <h1> on the page, so any
 * markdown `# Heading` or HTML `<h1>...</h1>` in body content is demoted to H2.
 */
function demoteBodyH1(text) {
  if (typeof text !== 'string' || !text) return text;
  return text
    .replace(/^(\s*)#(?!#)\s+/gm, '$1## ')
    .replace(/<h1(\b[^>]*)>/gi, '<h2$1>')
    .replace(/<\/h1>/gi, '</h2>');
}

function createSingleH1Lifecycles(fields) {
  const sanitize = (event) => {
    const data = event?.params?.data;
    if (!data || typeof data !== 'object') return;
    for (const field of fields) {
      if (typeof data[field] === 'string') {
        data[field] = demoteBodyH1(data[field]);
      }
    }
  };

  return {
    beforeCreate(event) {
      sanitize(event);
    },
    beforeUpdate(event) {
      sanitize(event);
    },
  };
}

module.exports = { demoteBodyH1, createSingleH1Lifecycles };
