import { inject as service } from '@ember/service';
import DataTableRoute from 'ember-data-table/route';
import merge from 'lodash/merge';

export default class NetElementsRoute extends DataTableRoute {
  modelName = 'net-element';
  @service store;

  queryParams = merge(
    {
      withGeometry: { refreshModel: true },
      onlyValid: { refreshModel: true },
    },
    this.queryParams,
  );

  mergeQueryOptions(params) {
    if (!params.withGeometry && !params.onlyValid) {
      params.filter = {};
      delete params.withGeometry;
      delete params.onlyValid;
      return params;
    }
    if (params.withGeometry) {
      params.filter = {
        ':has:geometries': params.withGeometry,
      };
    }
    if (params.onlyValid) {
      const now = new Date().toISOString().substring(0, 10); // get only the date part
      params.filter = {
        ':lte:begin-validity': now,
        ':gt:end-validity': now,
      };
    }
    delete params.withGeometry;
    delete params.onlyValid;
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
    console.log(options);
    return this.store.query('net-element', options);
  }
}
