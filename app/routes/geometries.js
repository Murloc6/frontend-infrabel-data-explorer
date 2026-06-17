import { inject as service } from '@ember/service';
import DataTableRoute from 'ember-data-table/route';

export default class GeometriesRoute extends DataTableRoute {
  modelName = 'geometry';
}
