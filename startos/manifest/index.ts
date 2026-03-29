import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'spaces-hex-tool',
  title: 'Spaces Hex Tool',
  license: 'MIT',
  packageRepo:
    'https://github.com/horologger/spaces-hex-tool-startos',
  upstreamRepo: 'https://github.com/horologger/spaces-hex-tool',
  marketingUrl: 'https://spacesprotocol.org/',
  donationUrl: null,
  docsUrls: [
    'https://github.com/horologger/spaces-hex-tool/blob/main/README.md',
  ],
  description: { short, long },
  volumes: ['main'],
  images: {
    main: {
      source: {
        dockerTag: 'horologger/spaces-hex-tool:v2.0.1',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
  alerts: {
    install: null,
    update: null,
    uninstall: null,
    restore: null,
    start: null,
    stop: null,
  },
  dependencies: {},
})
