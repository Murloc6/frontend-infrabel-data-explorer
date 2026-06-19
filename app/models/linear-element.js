import { attr } from '@ember-data/model';
import NetElementModel from 'frontend-infrabel-data-explorer/models/net-element';

export default class LinearElementModel extends NetElementModel {
  @attr('string') label;
  @attr('string') canonicalUri;
}
