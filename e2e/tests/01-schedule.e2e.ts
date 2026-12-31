import { describe, test } from '@e2e-dev/mobile';
import { expect } from 'e2e';

// The same test runs on main (React Native core) and expo-ui (SwiftUI). The controls
// are different, so each branch commits its own recording of the agent step in
// .e2e/cache. The checks after the step are deterministic, and they confirm the recording.
describe('schedule', { serial: true, tags: ['smoke', 'schedule'] }, () => {
  test('finds a Friday session and opens its details', async ({ app, agent, screen }) => {
    await app.clearState();
    await app.open();
    await expect(screen.getByText('9:00 AM').first()).toBeVisible({ timeout: 30_000 });

    await agent.act('Show the Friday sessions, then open the session titled {title}.', {
      params: { title: 'Accessibility Is a Feature' },
    });

    // SwiftUI joins the row's label and value: "When, Friday 10:30 AM"
    await expect(screen.getByText(/Friday 10:30 AM$/)).toBeVisible({ timeout: 15_000 });
    await expect(screen.getByText('Parker Hughes')).toBeVisible();
  });
});
