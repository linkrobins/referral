'use strict';

// Admin has no forum route table. Private Facade can redirect guests from
// the root to login, dropping the referral code before the forum boots.
module.exports = function campaignUrl(base, code, enabledExtensions) {
  var signup = JSON.parse(enabledExtensions || '[]').includes('sycho-private-facade');
  return base.replace(/\/$/, '') + (signup ? '/signup' : '/') + '?ref=' + encodeURIComponent(code);
};
