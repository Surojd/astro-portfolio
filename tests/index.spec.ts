import { expect, test } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3000/';

test.describe('mobile version of nav', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/');
	});

	test('menu icon is shown on mobile', async ({ page, isMobile }) => {
		if (isMobile) {
			const burgerMenu = page.locator('#astronav-menu');
			await expect(burgerMenu).toBeVisible();
			const menuItems = page.locator('.astronav-toggle');
			await expect(menuItems).toHaveCount(3);
		}
	});
});

test.describe('ui test', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/');
	});

	test('website is shown correctly', async ({ page }) => {
		await expect(page).toHaveURL(baseURL);
		await expect(page).toHaveTitle('Full-Stack Developer in Nepal | Suroj Dangol');
		const metaDescription = page.locator("meta[name='description']");
		await expect(metaDescription).toHaveAttribute(
			'content',
			'Full-stack developer in Nepal building Java, Spring Boot, web, and mobile applications for teams in Nepal and worldwide.'
		);
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
			'href',
			'https://surojd.com/'
		);
		await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
			'content',
			'Full-Stack Developer in Nepal | Suroj Dangol'
		);
		await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
			'content',
			'summary_large_image'
		);
		const html = page.locator('html');
		await expect(html).toHaveClass('scroll-smooth');
		await expect(page.getByTestId('hero')).toBeVisible();
		await expect(page.getByTestId('about')).toBeVisible();
		await expect(page.getByTestId('projects')).toBeVisible();
		await expect(page.getByTestId('contact')).toBeVisible();
		await expect(page.getByTestId('footer')).toBeVisible();
	});

	test('navbar is shown correctly and working on desktop', async ({ page, isMobile }) => {
		const header = page.getByTestId('header');
		if (!isMobile) {
			await expect(header).toBeVisible();
			await header.getByText('About').click();
			await expect(page).toHaveURL(new URL('/#about', baseURL).toString());
			await header.getByText('Projects').click();
			await expect(page).toHaveURL(new URL('/#projects', baseURL).toString());
			await header.getByText('Contact').click();
			await expect(page).toHaveURL(new URL('/#contact', baseURL).toString());
		}
	});
});

test.describe('testing button functionalities', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto(baseURL);
	});

	test('back to top button is working', async ({ page }) => {
		const scrollY = await page.evaluate(() => document.documentElement.scrollHeight);
		await page.evaluate(() => {
			window.scrollTo(0, scrollY);
		});
		await page.getByTestId('back-to-top-button').click();
		await page.evaluate(() => {
			window.scrollTo(0, 0);
		});
	});

	test('toggle theme button is working', async ({ page, isMobile }) => {
		if (!isMobile) {
			await page.getByTestId('theme-switch').click();
			await expect(page.locator('html')).toHaveClass('scroll-smooth dark');
			await page.evaluate(() => {
				window.localStorage.setItem('theme', 'dark');
			});
			await page.getByTestId('theme-switch').click();
			await expect(page.locator('html')).toHaveClass('scroll-smooth');
			await page.evaluate(() => {
				window.localStorage.removeItem('theme');
			});
		}
	});
});

test.describe('hover effect on cards', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/');
	});

	test('hover effect on cards is working', async ({ page }) => {
		await page.getByTestId('card').first().hover();
		await expect(page.locator('article').first()).toHaveClass(
			'rounded-xl bg-white p-3 shadow-lg duration-100 hover:scale-105 hover:transform hover:shadow-xl'
		);
	});
});
