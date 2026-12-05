'use strict';

const { createSeoLifecycles } = require('../../../../utils/seo-validation');

module.exports = createSeoLifecycles({
  uid: 'api::blog-post.blog-post',
  bodyFields: ['content'],
  routePrefix: '/blog',
});
