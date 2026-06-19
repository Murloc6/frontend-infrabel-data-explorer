import Model, { attr, belongsTo } from '@ember-data/model';

export default class NetElementModel extends Model {
  @attr('string') uri;
  @belongsTo('geometry', { async: false, inverse: null }) geometries;
}
