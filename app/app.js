import Application from '@ember/application';
import Resolver from 'ember-resolver';
import loadInitializers from 'ember-load-initializers';
import config from 'frontend-infrabel-data-explorer/config/environment';
import _ from 'lodash';

if (typeof window !== 'undefined' && typeof window.define === 'function') {
  window.define('lodash', [], () => ({ default: _, __esModule: true }));
  window.define('lodash/merge', [], () => ({
    default: _.merge,
    __esModule: true,
  }));
}

export default class App extends Application {
  modulePrefix = config.modulePrefix;
  podModulePrefix = config.podModulePrefix;
  Resolver = Resolver;
}

loadInitializers(App, config.modulePrefix);
