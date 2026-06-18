import { inject as service } from '@ember/service';
import DataTableRoute from 'ember-data-table/route';
import merge from 'lodash/merge';

export default class LinearElementsRoute extends DataTableRoute {
  modelName = 'linear-element';
  @service store;

  model(params) {
    const options = {
      sort: params.sort,
      page: {
        number: params.page,
        size: params.size,
      },
      include: 'geometries',
    };
    // TODO: sending an empty filter param to backend returns []
    if (params.filter) {
      options['filter'] = params.filter;
    }
    merge(options, this.mergeQueryOptions(params));
    //return this.store.query(this.modelName, options);
    return this.store.findAll('linear-element', options);
  }
}
