import { module, test } from 'qunit';
import { setupTest } from 'frontend-infrabel-data-explorer/tests/helpers';

module('Unit | Controller | linear-elements', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    let controller = this.owner.lookup('controller:linear-elements');
    assert.ok(controller);
  });
});
