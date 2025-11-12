import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('should load the homepage', async ({ page }) => {
    await page.goto('/');
    
    // Check if the hero section is visible
    await expect(page.locator('text=Ilori Adeola Joy')).toBeVisible();
    await expect(page.locator('text=Creative Universe')).toBeVisible();
  });

  test('should navigate to Work section when clicking Work link', async ({ page }) => {
    await page.goto('/');
    
    // Click Work navigation link
    await page.click('text=Work');
    
    // Wait for work section to be in viewport
    await page.waitForTimeout(500);
    
    // Check if work section is visible
    const workSection = page.locator('#work');
    await expect(workSection).toBeInViewport();
    await expect(page.locator('text=Selected Work')).toBeVisible();
  });

  test('should navigate to Contact section', async ({ page }) => {
    await page.goto('/');
    
    // Click Contact navigation link
    await page.click('text=Contact');
    
    await page.waitForTimeout(500);
    
    // Check if contact section is visible
    const contactSection = page.locator('#contact');
    await expect(contactSection).toBeInViewport();
  });

  test('should navigate to About page', async ({ page }) => {
    await page.goto('/');
    
    // Click About link
    await page.click('a[href="/about"]');
    
    // Check URL changed
    await expect(page).toHaveURL('/about');
    
    // Check about content is visible
    await expect(page.locator('text=About')).toBeVisible();
  });

  test('should toggle theme when clicking theme button', async ({ page }) => {
    await page.goto('/');
    
    // Get the html element to check class
    const html = page.locator('html');
    
    // Initially should be dark mode
    await expect(html).toHaveClass(/dark/);
    
    // Click theme toggle button
    await page.click('button[aria-label="Toggle theme"], button:has-text("Toggle theme")');
    
    // Wait for theme to change
    await page.waitForTimeout(300);
    
    // Should now be light mode
    await expect(html).not.toHaveClass(/dark/);
    
    // Click again
    await page.click('button[aria-label="Toggle theme"], button:has-text("Toggle theme")');
    
    await page.waitForTimeout(300);
    
    // Should be dark mode again
    await expect(html).toHaveClass(/dark/);
  });

  test('should show mobile menu on small screens', async ({ page }) => {
    // Set viewport to mobile size
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Mobile menu button should be visible
    const menuButton = page.locator('button:has-text("Menu"), button:has([class*="Menu"])').first();
    await expect(menuButton).toBeVisible();
    
    // Click to open mobile menu
    await menuButton.click();
    
    // Mobile menu should be visible
    await expect(page.locator('text=Work').last()).toBeVisible();
  });

  test('should have working download resume button', async ({ page }) => {
    await page.goto('/');
    
    // Find download button
    const downloadButton = page.locator('a:has-text("Download Resume"), a:has-text("Download My Resume")').first();
    await expect(downloadButton).toBeVisible();
    
    // Check it has download attribute
    await expect(downloadButton).toHaveAttribute('download');
  });
});
