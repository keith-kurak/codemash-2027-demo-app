import type { E2EConfig } from 'e2e';
import { mobile } from '@e2e-dev/mobile';
import { expoSimulators } from '@e2e-dev/eas';
import { claudeCode } from '@e2e-dev/acp';

// Hosted Expo Simulators. Pass a finished iOS simulator build with E2E_IOS_BUILD_ID.
// Agent steps record with the local Claude Code login (no API key).
// CI replays them from .e2e/cache with --strict-cache: zero model calls.
export default {
  projectId: 'codemash-2027-demo-app',
  tests: ['tests/**/*.e2e.ts'],
  timeout: 180_000,
  launchTimeout: 90_000,
  workers: 1,
  cache: { mode: 'read-write', dir: '.e2e/cache' },
  agents: { default: { executor: claudeCode({ model: 'sonnet' }) } },
  targets: [
    {
      name: 'ios',
      engine: mobile({
        platform: 'ios',
        device: expoSimulators({
          projectId: 'edc8d4be-e404-4c49-92ee-7106d6050b7f',
          buildId: process.env.E2E_IOS_BUILD_ID || undefined,
          maxDurationMinutes: 15,
          maxIdleTimeMinutes: 5,
          tags: ['e2e', ...(process.env.E2E_SESSION_TAGS ?? '').split(',').filter(Boolean)],
        }),
        videoTouches: false,
      }),
      app: { bundleId: 'dev.expo.codemash2027.agenda' },
    },
  ],
  video: 'on',
  reporters: ['list', 'markdown', 'junit'],
} satisfies E2EConfig;
