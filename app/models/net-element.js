import Model, { attr, belongsTo } from '@ember-data/model';

export default class NetElementModel extends Model {
  @attr('string') uri;
  @attr('date') beginValidity;
  @attr('date') endValidity;
  @belongsTo('geometry', { async: false, inverse: null }) geometries;
}
