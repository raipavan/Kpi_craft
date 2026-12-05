'use strict';

const { createSeoLifecycles } = require('../../../../utils/seo-validation');

module.exports = createSeoLifecycles({
  uid: 'api::case-study.case-study',
  bodyFields: ['challenge', 'solution'],
  routePrefix: '/case-studies',
});
