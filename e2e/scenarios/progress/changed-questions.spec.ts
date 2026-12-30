import { test, expect } from '../../fixtures';

test.describe('Progress of an older catalogue @regression', () => {
    test('an answer to a replaced question is dropped, the others stay', async ({ page }) => {
        await page.goto('/');
        await page.evaluate(() => localStorage.setItem('progress', JSON.stringify({ 1: 4, 59: 2 })));

        await page.goto('/?frage=59');
        await expect(page.getByTestId('progress-answered')).toContainText('1/310');
        await expect(page.getByTestId('answer-de-2')).toHaveAttribute('aria-checked', 'false');

        await page.getByTestId('answer-de-4').click();
        await page.reload();
        await expect(page.getByTestId('progress-answered')).toContainText('2/310');
        await expect(page.getByTestId('answer-de-4')).toHaveAttribute('aria-checked', 'true');
    });
});
