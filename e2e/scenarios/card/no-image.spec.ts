import { test, expect } from '../../fixtures';

test.describe('Card without a picture @regression', () => {
    test('the question fills the whole card on a wide screen', async ({ page }) => {
        await page.goto('/?frage=59');
        const answer = page.locator('[role="radio"]').first();
        await expect(answer).toBeVisible();

        const answerBox = await answer.boundingBox();
        const cardBox = await page.getByRole('article').boundingBox();
        expect(answerBox?.width ?? 0).toBeGreaterThan((cardBox?.width ?? 0) * 0.8);
    });
});
