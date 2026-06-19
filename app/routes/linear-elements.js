import { inject as service } from '@ember/service';
import DataTableRoute from 'ember-data-table/route';
import merge from 'lodash/merge';

export default class LinearElementsRoute extends DataTableRoute {
  modelName = 'linear-element';
  @service store;

  queryParams = merge(
    { withGeometry: { refreshModel: true } },
    this.queryParams,
  );

  mergeQueryOptions(params) {
    if (params.withGeometry) {
      params.filter = {
        ':has:geometries': params.withGeometry,
      };
    } else {
      params.filter = {};
    }
    delete params.withGeometry;
    return params;
  }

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
    merge(options, this.mergeQueryOptions(params));
    if (params.filter) {
      options['filter'] = params.filter;
    }
    //return this.store.query(this.modelName, options);
    return this.store.query('linear-element', options);
  }
}
