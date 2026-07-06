import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import DataTableController from 'ember-data-table/controller';

export default class NetElementsController extends DataTableController {
  @tracked withGeometry = false;
  @tracked onlyValid = false;

  @tracked lat = 43.23526;
  @tracked lng = 1.57398;
  @tracked zoom = 12;

  @action
  changeWithGeometryValue(value) {
    this.withGeometry = value;
  }

  @action
  changeOnlyValid(value) {
    this.onlyValid = value;
  }
}
