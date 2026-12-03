import { defineConfig } from '@rspack/cli';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  mode: 'production',
  entry: './src/index.tsx',
  devtool: 'source-map',
  target: 'web',
  performance: false,
  resolve: {
    extensions: ['.tsx', '.ts', '.jsx', '.js', '.json'],
    tsConfig: path.resolve(__dirname, 'tsconfig.json'),
  },
  module: {
    parser: {
      // `import styles from './x.module.css'` (default export of class names).
      'css/auto': { namedExports: false },
    },
    rules: [
      { test: /\.css$/, type: 'css/auto' },
      { test: /\.svg$/, type: 'asset/resource' },
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        loader: 'builtin:swc-loader',
        options: {
          jsc: {
            target: 'esnext',
            parser: { syntax: 'typescript', tsx: true },
            transform: { react: { runtime: 'automatic', development: false } },
          },
        },
        type: 'javascript/auto',
      },
    ],
  },
  output: {
    path: path.resolve(__dirname, 'dist-rspack'),
    filename: '[name].js',
    clean: true,
  },
});
