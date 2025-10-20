// src/types/vite-plugin-eslint.d.ts
declare module "vite-plugin-eslint" {
  import { Plugin } from "vite";

  interface Options {
    include?: string | string[];
    exclude?: string | string[];
    cache?: boolean;
    emitWarning?: boolean;
    emitError?: boolean;
  }

  export default function eslintPlugin(options?: Options): Plugin;
}
