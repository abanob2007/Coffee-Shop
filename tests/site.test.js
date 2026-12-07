import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';

const html = readFileSync(
join(process.cwd(), 'index.html'),
'utf8'
);

const dom = new JSDOM(html);
const document = dom.window.document;

describe('Coffee Shop Website Tests', () => {

it('should have the correct page title', () => {
expect(document.title).toBe('Coffee Shop - CI/CD Project');
});

it('should contain all main sections', () => {
const sections = [
'about',
'menu',
'testimonials',
'gallery',
'contact'
];

sections.forEach((id) => {
  expect(document.getElementById(id)).not.toBeNull();
});
});

it('should contain 6 menu items', () => {
expect(
document.querySelectorAll('.menu-item').length
).toBe(6);
});

it('should contain 5 customer testimonials', () => {
expect(
document.querySelectorAll('.testimonial').length
).toBe(5);
});

it('should contain 6 gallery images', () => {
expect(
document.querySelectorAll('.gallery-image').length
).toBe(6);
});

it('should link the CSS and JavaScript files', () => {
expect(
document.querySelector('link[href="style.css"]')
).not.toBeNull();

expect(
  document.querySelector('script[src="script.js"]')
).not.toBeNull();
});

});