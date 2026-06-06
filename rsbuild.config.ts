import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { ModuleFederationPlugin } from '@module-federation/enhanced/rspack'

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginReact()],
  tools: {
    rspack: {
      plugins: [
          new ModuleFederationPlugin({
            name: 'mf_manifest_test',
            manifest: {
              filePath: 'client/',
            },
          })
      ]
    }
  }
});
