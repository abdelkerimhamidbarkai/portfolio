/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Clé d'accès Web3Forms (https://web3forms.com) — voir .env.example */
  readonly PUBLIC_WEB3FORMS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
