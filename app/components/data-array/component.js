import Component from '@glimmer/component';
import podNames from 'ember-component-css/pod-names';

export default class DataArray extends Component {
  model = null;

  attributes = '';

  get styleNamespace() {
    return podNames['data-array'];
  }
}
