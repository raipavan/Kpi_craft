'use strict';

const { createSeoLifecycles } = require('../../../../utils/seo-validation');

module.exports = createSeoLifecycles({
  uid: 'api::service.service',
  bodyFields: ['content'],
  routePrefix: null,
});
