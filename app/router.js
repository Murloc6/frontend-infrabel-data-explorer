import EmberRouter from '@ember/routing/router';
import config from 'frontend-infrabel-data-explorer/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function () {
  this.route('geometries');
  this.route('linear-elements');
  this.route('net-elements');
});
