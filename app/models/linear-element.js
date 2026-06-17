import Model, { attr, belongsTo, hasMany } from '@ember-data/model';

export default class LinearElementModel extends Model {
  @attr('string') label;
  @attr('string') uri;
  @attr('string') canonicalUri;

  @hasMany('geometry', { async: false, inverse: null }) geometries;

  get geometries_number() {
    return this.geometries.length;
  }
}
