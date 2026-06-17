import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import DataTableController from 'ember-data-table/controller';

export default class LinearElementsController extends DataTableController {
  @tracked withGeometry = true;

  @action
  changeWithGeometryValue(value) {
    this.withGeometry = value;
  }
}
