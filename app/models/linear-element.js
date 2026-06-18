import Model, { attr, belongsTo, hasMany } from '@ember-data/model';

export default class LinearElementModel extends Model {
  @attr('string') label;
  @attr('string') uri;
  @attr('string') canonicalUri;

  @belongsTo('geometry', { async: false, inverse: null }) geometries;

}
