import { module, test } from 'qunit';
import { setupTest } from 'frontend-infrabel-data-explorer/tests/helpers';

module('Unit | Route | linear-elements', function (hooks) {
  setupTest(hooks);

  test('it exists', function (assert) {
    let route = this.owner.lookup('route:linear-elements');
    assert.ok(route);
  });
});
