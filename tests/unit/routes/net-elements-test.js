import { module, test } from 'qunit';
import { setupTest } from 'frontend-infrabel-data-explorer/tests/helpers';

module('Unit | Route | net-elements', function (hooks) {
  setupTest(hooks);

  test('it exists', function (assert) {
    let route = this.owner.lookup('route:net-elements');
    assert.ok(route);
  });
});
