import { module, test } from 'qunit';
import { setupTest } from 'frontend-infrabel-data-explorer/tests/helpers';

module('Unit | Route | geometries', function (hooks) {
  setupTest(hooks);

  test('it exists', function (assert) {
    let route = this.owner.lookup('route:geometries');
    assert.ok(route);
  });
});
