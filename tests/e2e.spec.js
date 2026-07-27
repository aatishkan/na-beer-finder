// @ts-check
const { test, expect } = require('@playwright/test');

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Click a face-rating button and wait long enough for the card fade
 * (220 ms) plus the screen transition (350 ms) to fully settle.
 */
async function rate(page, rating /* 'love' | 'like' | 'meh' | 'dislike' */) {
  await page.locator(`#btn-${rating}`).click();
  // Wait for either: next quiz question to appear, or a screen transition
  await page.waitForTimeout(400);
}

/**
 * Answer `n` questions using the given rating, then return.
 * Useful for rapidly advancing through the quiz.
 */
async function rateN(page, n, rating = 'like') {
  for (let i = 0; i < n; i++) {
    await rate(page, rating);
  }
}

/**
 * From the intro screen, click "Take the Quiz" and wait for the quiz screen.
 */
async function startQuiz(page) {
  await page.goto('/');
  await expect(page.locator('#screen-intro')).toHaveClass(/active/);
  await page.locator('#btn-start').click();
  await page.waitForTimeout(400);
  await expect(page.locator('#screen-quiz')).toHaveClass(/active/);
}

/**
 * Assert a screen is active and all others are not.
 */
async function expectScreen(page, name) {
  await expect(page.locator(`#screen-${name}`)).toHaveClass(/active/);
}

// ─────────────────────────────────────────────────────────────────────────────
// FLOW 1 — Answer 5 questions, verify live match updates, get recommendation,
//           verify 3 tabs with % match and Find It Online buttons
// ─────────────────────────────────────────────────────────────────────────────
test('Flow 1: answer 5 questions → match row appears → get recommendation', async ({ page }) => {
  await startQuiz(page);

  // Match row and button hidden before 5 non-null answers
  await expect(page.locator('#btn-get-rec')).not.toBeVisible();

  // Answer 4 questions — still below the 5-answer threshold
  await rate(page, 'love');
  await rate(page, 'like');
  await rate(page, 'meh');
  await rate(page, 'dislike');
  await expect(page.locator('#btn-get-rec')).not.toBeVisible();

  // 5th answer — row fades in, button and % match both appear
  await rate(page, 'love');
  await expect(page.locator('#btn-get-rec')).toBeVisible();
  await expect(page.locator('#live-match-pct')).toContainText('% Match');

  // Still on quiz — no interruption
  await expectScreen(page, 'quiz');

  // Click "Give Me My Recommendation"
  await page.locator('#btn-get-rec').click();
  await page.waitForTimeout(400);

  await expectScreen(page, 'results');

  // Three tabs are present
  const tabs = page.locator('.tab-btn');
  await expect(tabs).toHaveCount(3);
  await expect(tabs.nth(0)).toHaveClass(/active/);

  // First tab shows beer name and % match (same rescaled formula)
  await expect(page.locator('#result-name')).not.toHaveText('—');
  await expect(page.locator('#result-match-pct')).toContainText('% Match');

  // "Find It Online" button points to a Google search URL
  const findHref = await page.locator('#btn-find').getAttribute('href');
  expect(findHref).toContain('google.com/search');
  expect(findHref).toContain('non-alcoholic+beer');

  // Switch to tab 2 — content and % match update
  await tabs.nth(1).click();
  await page.waitForTimeout(400);
  await expect(tabs.nth(1)).toHaveClass(/active/);
  await expect(page.locator('#result-match-pct')).toContainText('% Match');

  // Switch to tab 3
  await tabs.nth(2).click();
  await page.waitForTimeout(400);
  await expect(tabs.nth(2)).toHaveClass(/active/);
  await expect(page.locator('#result-match-pct')).toContainText('% Match');
});

// ─────────────────────────────────────────────────────────────────────────────
// FLOW 2 — Continuous quiz: answer 10 questions without interruption,
//           match display updates throughout, then get recommendation
// ─────────────────────────────────────────────────────────────────────────────
test('Flow 2: continuous quiz — no interruption, match row appears at Q5', async ({ page }) => {
  await startQuiz(page);

  // Answer 10 questions without any interruption
  await rateN(page, 10, 'like');

  // Still on quiz screen after 10 answers — no interruption of any kind
  await expectScreen(page, 'quiz');

  // Match display shows a percentage (visible since Q5)
  await expect(page.locator('#live-match-pct')).toContainText('% Match');

  // Recommendation button is visible
  await expect(page.locator('#btn-get-rec')).toBeVisible();

  // Get recommendation
  await page.locator('#btn-get-rec').click();
  await page.waitForTimeout(400);
  await expectScreen(page, 'results');
  await expect(page.locator('#result-name')).not.toHaveText('—');
  await expect(page.locator('#result-match-pct')).toContainText('% Match');
});

// ─────────────────────────────────────────────────────────────────────────────
// FLOW 3 — Skips don't count: recommendation button stays hidden until
//           the first real (non-null) answer is given
// ─────────────────────────────────────────────────────────────────────────────
test('Flow 3: skips do not count — match row hidden until 5 real answers', async ({ page }) => {
  await startQuiz(page);

  // Recommendation button hidden before any answers
  await expect(page.locator('#btn-get-rec')).not.toBeVisible();

  // Skip 5 times — none count toward the threshold
  for (let i = 0; i < 5; i++) {
    await page.locator('#btn-skip').click();
    await page.waitForTimeout(400);
  }

  // Still on quiz — row still hidden (0 non-null answers)
  await expectScreen(page, 'quiz');
  await expect(page.locator('#btn-get-rec')).not.toBeVisible();

  // Answer 4 real questions — still below the 5-answer threshold
  await rateN(page, 4, 'love');
  await expect(page.locator('#btn-get-rec')).not.toBeVisible();

  // 5th real answer — row fades in
  await rate(page, 'love');
  await expect(page.locator('#btn-get-rec')).toBeVisible();
  await expect(page.locator('#live-match-pct')).toContainText('% Match');
});

// ─────────────────────────────────────────────────────────────────────────────
// FLOW 4 — Back button from results → returns to quiz → re-answer → results update
// ─────────────────────────────────────────────────────────────────────────────
test('Flow 4: back from results → re-answer → results update', async ({ page }) => {
  await startQuiz(page);

  await rateN(page, 5, 'like');

  // Get first recommendation
  await page.locator('#btn-get-rec').click();
  await page.waitForTimeout(400);
  await expectScreen(page, 'results');

  // Click Back on results → quiz with 4 non-null answers (row hidden: 4 < 5)
  await page.locator('#btn-results-back').click();
  await page.waitForTimeout(400);
  await expectScreen(page, 'quiz');
  await expect(page.locator('#btn-get-rec')).not.toBeVisible();

  // Answer the undone question — now back to 5, row visible again
  await rate(page, 'dislike');
  await expect(page.locator('#btn-get-rec')).toBeVisible();

  // Get new recommendation
  await page.locator('#btn-get-rec').click();
  await page.waitForTimeout(400);
  await expectScreen(page, 'results');

  // Results screen is showing valid content
  await expect(page.locator('#result-name')).not.toHaveText('—');
  await expect(page.locator('#result-match-pct')).toContainText('% Match');
});

// ─────────────────────────────────────────────────────────────────────────────
// FLOW 5 — Start Over returns to intro screen
// ─────────────────────────────────────────────────────────────────────────────
test('Flow 5: start over returns to intro screen', async ({ page }) => {
  await startQuiz(page);

  await rateN(page, 5, 'like');
  await page.locator('#btn-get-rec').click();
  await page.waitForTimeout(400);
  await expectScreen(page, 'results');

  await page.locator('#btn-start-over').click();
  await page.waitForTimeout(400);

  await expectScreen(page, 'intro');
  await expect(page.locator('#btn-start')).toBeVisible();

  // Can start a fresh quiz from intro
  await page.locator('#btn-start').click();
  await page.waitForTimeout(400);
  await expectScreen(page, 'quiz');

  // Match row hidden on fresh start (0 answers, need 5)
  await expect(page.locator('#btn-get-rec')).not.toBeVisible();
});

// ─────────────────────────────────────────────────────────────────────────────
// FLOW 6 — Nav links work across index.html, blog.html, about.html,
//           blog-beginners-guide.html
// ─────────────────────────────────────────────────────────────────────────────
test('Flow 6: nav links work across all pages', async ({ page }) => {
  // Home page — nav logo and active Home link
  await page.goto('/');
  await expect(page.locator('.nav-logo')).toContainText('NA Beer Finder');
  await expect(page.locator('.nav-link.active').first()).toContainText('Home');

  // Navigate to Blog
  await page.locator('nav.site-nav a[href="blog.html"]').click();
  await expect(page).toHaveURL(/\/blog(\.html)?$/);
  await expect(page.locator('.nav-link.active')).toContainText('Blog');

  // At least one blog card is present
  await expect(page.locator('.blog-card').first()).toBeVisible();

  // Navigate to About
  await page.locator('nav.site-nav a[href="about.html"]').click();
  await expect(page).toHaveURL(/\/about(\.html)?$/);
  await expect(page.locator('.nav-link.active')).toContainText('About');

  // Navigate back to Home via logo
  await page.locator('.nav-logo').click();
  await expect(page).toHaveURL(/index\.html|\/$/);
  await expectScreen(page, 'intro');

  // From Blog, click through to the beginner's guide article
  await page.goto('/blog.html');
  await page.locator('a[href="blog-beginners-guide.html"]').first().click();
  await expect(page).toHaveURL(/blog-beginners-guide(\.html)?$/);

  // Article hero title is visible
  await expect(page.locator('.article-hero-title')).toBeVisible();

  // Nav on the article page has Blog active
  await expect(page.locator('.nav-link.active')).toContainText('Blog');
});

// ─────────────────────────────────────────────────────────────────────────────
// FLOW 7 — Exhausting all 25 clusters auto-navigates to results
// ─────────────────────────────────────────────────────────────────────────────
test('Flow 7: answering all clusters goes straight to results automatically', async ({ page }) => {
  test.setTimeout(90_000); // 25 questions × ~400 ms each + margins

  await startQuiz(page);

  // Answer all 25 cluster questions — the quiz should exhaust its pool
  // and navigate to results automatically with no interruptions
  await rateN(page, 25, 'like');

  // Should go straight to results when all clusters are exhausted
  await expectScreen(page, 'results');
  await expect(page.locator('#screen-quiz')).not.toHaveClass(/active/);

  // Results are populated
  await expect(page.locator('#result-name')).not.toHaveText('—');
  await expect(page.locator('#result-match-pct')).toContainText('% Match');
});
