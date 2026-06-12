import { module, test } from 'qunit';
import { setupTest } from 'frontend-infrabel-data-explorer/tests/helpers';

module('Unit | Controller | geometries', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    let controller = this.owner.lookup('controller:geometries');
    assert.ok(controller);
  });
});
