import { Page } from '@playwright/test';
import { DEFAULT_THROTTLE_MS } from '../data/test-data';

/** Add a fixed delay (ms) to every API call, used to measure flakiness. */
export async function applyApiThrottle(page: Page, delayMs = DEFAULT_THROTTLE_MS): Promise<void> {
  await page.route('**/api/**', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, delayMs));
    await route.continue();
  });
}

/** Read THROTTLE_MS from the environment, falling back to a spec-specific delay. */
export async function applyThrottleFromEnv(page: Page, fallbackMs = 0): Promise<void> {
  const delay = Number(process.env.THROTTLE_MS ?? fallbackMs);
  if (delay > 0) await applyApiThrottle(page, delay);
}
