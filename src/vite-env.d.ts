/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL вебхука для приёма заявок. Если не задан — включён демонстрационный режим. */
  readonly VITE_LEADS_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
