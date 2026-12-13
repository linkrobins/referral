'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const campaignUrl = require('./campaignUrl');

test('Private Facade campaigns go directly to signup and preserve the forum path', () => {
  assert.equal(campaignUrl('https://example.org/forum/', 'A+B', '["sycho-private-facade"]'), 'https://example.org/forum/signup?ref=A%2BB');
});

test('without Private Facade campaigns still open the forum root', () => {
  assert.equal(campaignUrl('https://example.org/forum', 'CODE', '["other-extension"]'), 'https://example.org/forum/?ref=CODE');
});

test('root installations only use signup with Private Facade enabled', () => {
  assert.equal(campaignUrl('https://example.org', 'ABC', '["other","sycho-private-facade"]'), 'https://example.org/signup?ref=ABC');
  assert.equal(campaignUrl('https://example.org/', 'ABC'), 'https://example.org/?ref=ABC');
});
