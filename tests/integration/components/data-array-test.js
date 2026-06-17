import { module, test } from 'qunit';
import { setupRenderingTest } from 'frontend-infrabel-data-explorer/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | data-array', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(hbs`<DataArray />`);

    assert.dom().hasText('');

    // Template block usage:
    await render(hbs`
      <DataArray>
        template block text
      </DataArray>
    `);

    assert.dom().hasText('template block text');
  });
});
