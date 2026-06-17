import { setupTest } from 'frontend-infrabel-data-explorer/tests/helpers';
import { module, test } from 'qunit';

module('Unit | Model | linear element', function (hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function (assert) {
    const store = this.owner.lookup('service:store');
    const model = store.createRecord('linear-element', {});
    assert.ok(model, 'model exists');
  });
});
