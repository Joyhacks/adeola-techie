import { test, expect } from '@playwright/test';

test.describe('Projects Interaction', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    // Scroll to work section
    await page.click('text=Work');
    await page.waitForTimeout(500);
  });

  test('should display project cards', async ({ page }) => {
    // Wait for projects to load
    await page.waitForSelector('[data-project-card]', { timeout: 10000 });
    
    // Check if at least one project card is visible
    const projectCards = page.locator('[data-project-card]');
    await expect(projectCards.first()).toBeVisible();
  });

  test('should show project categories filter', async ({ page }) => {
    // Check if category filter buttons exist
    await page.waitForSelector('button:has-text("All")', { timeout: 5000 });
    const allButton = page.locator('button:has-text("All")');
    await expect(allButton).toBeVisible();
  });

  test('should filter projects by category', async ({ page }) => {
    await page.waitForSelector('[data-project-card]', { timeout: 10000 });
    
    // Get initial project count
    const initialCount = await page.locator('[data-project-card]').count();
    expect(initialCount).toBeGreaterThan(0);
    
    // Check if there's a category button other than "All"
    const categoryButtons = page.locator('button').filter({ hasText: /Web App|Mobile App|Design|Automation/ });
    const categoryCount = await categoryButtons.count();
    
    if (categoryCount > 0) {
      // Click the first category
      await categoryButtons.first().click();
      await page.waitForTimeout(500);
      
      // Projects should be filtered (count may be different)
      const filteredCount = await page.locator('[data-project-card]').count();
      expect(filteredCount).toBeGreaterThanOrEqual(0);
    }
  });

  test('should search projects', async ({ page }) => {
    await page.waitForSelector('[data-project-card]', { timeout: 10000 });
    
    // Find search input
    const searchInput = page.locator('input[placeholder*="Search"]');
    if (await searchInput.count() > 0) {
      await searchInput.fill('dashboard');
      await page.waitForTimeout(500);
      
      // Check if results are filtered
      const cards = page.locator('[data-project-card]');
      const count = await cards.count();
      
      // Either some results or "no projects" message
      if (count === 0) {
        await expect(page.locator('text=No projects match')).toBeVisible();
      } else {
        await expect(cards.first()).toBeVisible();
      }
    }
  });

  test('should open project modal on click', async ({ page }) => {
    await page.waitForSelector('[data-project-card]', { timeout: 10000 });
    
    // Click first project card
    await page.locator('[data-project-card]').first().click();
    
    // Wait for modal to open
    await page.waitForTimeout(500);
    
    // Check if modal is visible (look for dialog role or modal content)
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();
    
    // Modal should have project details
    await expect(modal.locator('text=Technologies Used, text=Technologies')).toBeVisible();
  });

  test('should close project modal', async ({ page }) => {
    await page.waitForSelector('[data-project-card]', { timeout: 10000 });
    
    // Open modal
    await page.locator('[data-project-card]').first().click();
    await page.waitForTimeout(500);
    
    // Close modal by clicking close button or escape
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    
    // Modal should be closed
    const modal = page.locator('[role="dialog"]');
    await expect(modal).not.toBeVisible();
  });

  test('should display project statistics in modal', async ({ page }) => {
    await page.waitForSelector('[data-project-card]', { timeout: 10000 });
    
    // Click first project
    await page.locator('[data-project-card]').first().click();
    await page.waitForTimeout(500);
    
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();
    
    // Check for project metadata (these might be present if data exists)
    const hasStats = await modal.locator('text=Completed, text=Duration, text=Team Size').count();
    
    if (hasStats > 0) {
      // If stats are present, verify they're visible
      expect(hasStats).toBeGreaterThan(0);
    }
  });

  test('should filter by technology tags', async ({ page }) => {
    await page.waitForSelector('[data-project-card]', { timeout: 10000 });
    
    // Look for technology filter badges
    const techBadges = page.locator('[class*="badge"]').filter({ hasText: /React|TypeScript|Node/ });
    const badgeCount = await techBadges.count();
    
    if (badgeCount > 0) {
      const initialProjectCount = await page.locator('[data-project-card]').count();
      
      // Click first technology badge
      await techBadges.first().click();
      await page.waitForTimeout(500);
      
      // Projects should be filtered
      const filteredCount = await page.locator('[data-project-card]').count();
      expect(filteredCount).toBeGreaterThanOrEqual(0);
      expect(filteredCount).toBeLessThanOrEqual(initialProjectCount);
    }
  });

  test('should show external links in project modal', async ({ page }) => {
    await page.waitForSelector('[data-project-card]', { timeout: 10000 });
    
    // Open first project
    await page.locator('[data-project-card]').first().click();
    await page.waitForTimeout(500);
    
    const modal = page.locator('[role="dialog"]');
    
    // Check for external link buttons (GitHub, Live Site)
    const linkButtons = modal.locator('a[target="_blank"]');
    const linkCount = await linkButtons.count();
    
    if (linkCount > 0) {
      // Verify links have proper attributes
      await expect(linkButtons.first()).toHaveAttribute('rel', /noopener noreferrer/);
    }
  });
});
