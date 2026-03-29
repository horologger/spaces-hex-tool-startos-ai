import { VersionInfo } from '@start9labs/start-sdk'

export const v_2_0_0_0_b0 = VersionInfo.of({
  version: '2.0.0:0-beta.0',
  releaseNotes: {
    en_US: 'Update to upstream v2.0.0',
    es_ES: 'Actualizacion a la version upstream v2.0.0',
    de_DE: 'Aktualisierung auf Upstream v2.0.0',
    pl_PL: 'Aktualizacja do upstream v2.0.0',
    fr_FR: 'Mise a jour vers upstream v2.0.0',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
