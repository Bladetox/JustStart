/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Where page views and clicks are sent. Defaults to Vula's collector. */
  readonly VITE_ANALYTICS_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
