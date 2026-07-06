'use strict';

import EmberApp from 'ember-cli/lib/broccoli/ember-app.js';
import { compatBuild } from '@embroider/compat';
import { Webpack } from '@embroider/webpack';

export default async function (defaults) {
  const app = new EmberApp(defaults, {
    // Add options here
    sassOptions: {
      extension: 'scss',
    },
    fingerprint: {
      exclude: [
        'images/layers-2x.png',
        'images/layers.png',
        'images/marker-icon-2x.png',
        'images/marker-icon.png',
        'images/marker-shadow.png',
      ],
    },
    allowUnsafeDynamicComponents: true,
  });

  return compatBuild(app, Webpack, {
    allowUnsafeDynamicComponents: true,
  });
};
