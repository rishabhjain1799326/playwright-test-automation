/**
 * Web Element Scanner
 * Scans the website and identifies all interactive elements
 * Run this to discover page elements before building tests
 */

import { chromium } from '@playwright/test';

async function scanWebElements() {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    await page.goto('https://testautomationpractice.blogspot.com/', { waitUntil: 'networkidle' });

    console.log('\n========== WEB ELEMENT SCAN RESULTS ==========\n');

    // Scan all input fields
    const inputs = await page.$$eval('input', (elements: any[]) =>
      elements.map((el) => ({
        type: el.getAttribute('type') || 'text',
        name: el.getAttribute('name') || 'N/A',
        id: el.getAttribute('id') || 'N/A',
        placeholder: el.getAttribute('placeholder') || 'N/A',
        value: el.getAttribute('value') || 'N/A',
        selector: el.outerHTML.substring(0, 150),
      }))
    );

    console.log('1. INPUT FIELDS:');
    inputs.forEach((input, idx) => {
      console.log(`   ${idx + 1}. Type: ${input.type}, Name: ${input.name}, ID: ${input.id}`);
    });

    // Scan all buttons
    const buttons = await page.$$eval('button, input[type="button"], input[type="submit"]', (elements: any[]) =>
      elements.map((el) => ({
        text: el.textContent || el.value || 'N/A',
        type: el.getAttribute('type') || 'N/A',
        name: el.getAttribute('name') || 'N/A',
        id: el.getAttribute('id') || 'N/A',
      }))
    );

    console.log('\n2. BUTTONS:');
    buttons.forEach((btn, idx) => {
      console.log(`   ${idx + 1}. Text: "${btn.text}", Type: ${btn.type}, Name: ${btn.name}`);
    });

    // Scan all select/dropdown elements
    const selects = await page.$$eval('select', (elements: any[]) =>
      elements.map((el) => ({
        name: el.getAttribute('name') || 'N/A',
        id: el.getAttribute('id') || 'N/A',
        options: Array.from(el.options).map((o: any) => o.textContent),
      }))
    );

    console.log('\n3. DROPDOWN/SELECT ELEMENTS:');
    selects.forEach((select, idx) => {
      console.log(`   ${idx + 1}. Name: ${select.name}, ID: ${select.id}`);
      console.log(`      Options: ${select.options.join(', ')}`);
    });

    // Scan all checkboxes
    const checkboxes = await page.$$eval('input[type="checkbox"]', (elements: any[]) =>
      elements.map((el) => ({
        name: el.getAttribute('name') || 'N/A',
        id: el.getAttribute('id') || 'N/A',
        value: el.getAttribute('value') || 'N/A',
      }))
    );

    console.log('\n4. CHECKBOXES:');
    checkboxes.forEach((cb, idx) => {
      console.log(`   ${idx + 1}. Name: ${cb.name}, ID: ${cb.id}, Value: ${cb.value}`);
    });

    // Scan all radio buttons
    const radios = await page.$$eval('input[type="radio"]', (elements: any[]) =>
      elements.map((el) => ({
        name: el.getAttribute('name') || 'N/A',
        id: el.getAttribute('id') || 'N/A',
        value: el.getAttribute('value') || 'N/A',
      }))
    );

    console.log('\n5. RADIO BUTTONS:');
    radios.forEach((radio, idx) => {
      console.log(`   ${idx + 1}. Name: ${radio.name}, ID: ${radio.id}, Value: ${radio.value}`);
    });

    // Scan all text areas
    const textareas = await page.$$eval('textarea', (elements: any[]) =>
      elements.map((el) => ({
        name: el.getAttribute('name') || 'N/A',
        id: el.getAttribute('id') || 'N/A',
        placeholder: el.getAttribute('placeholder') || 'N/A',
      }))
    );

    console.log('\n6. TEXT AREAS:');
    textareas.forEach((ta, idx) => {
      console.log(`   ${idx + 1}. Name: ${ta.name}, ID: ${ta.id}, Placeholder: ${ta.placeholder}`);
    });

    // Scan all links
    const links = await page.$$eval('a', (elements: any[]) =>
      elements.map((el) => ({
        text: el.textContent?.trim() || 'N/A',
        href: el.getAttribute('href') || 'N/A',
        id: el.getAttribute('id') || 'N/A',
      }))
    );

    console.log('\n7. LINKS:');
    links.slice(0, 10).forEach((link, idx) => {
      console.log(`   ${idx + 1}. Text: "${link.text}", Href: ${link.href}`);
    });
    if (links.length > 10) console.log(`   ... and ${links.length - 10} more links`);

    // Scan all tables
    const tables = await page.$$eval('table', (elements: any[]) =>
      elements.map((el) => ({
        id: el.getAttribute('id') || 'N/A',
        className: el.getAttribute('class') || 'N/A',
        rows: el.querySelectorAll('tr').length,
        columns: el.querySelectorAll('th').length || el.querySelectorAll('td').length,
      }))
    );

    console.log('\n8. TABLES:');
    tables.forEach((table, idx) => {
      console.log(`   ${idx + 1}. ID: ${table.id}, Class: ${table.className}, Rows: ${table.rows}, Columns: ${table.columns}`);
    });

    // Scan all headings
    const headings = await page.$$eval('h1, h2, h3, h4, h5, h6', (elements: any[]) =>
      elements.map((el) => ({
        tag: el.tagName,
        text: el.textContent?.trim() || 'N/A',
        id: el.getAttribute('id') || 'N/A',
      }))
    );

    console.log('\n9. HEADINGS:');
    headings.forEach((heading, idx) => {
      console.log(`   ${idx + 1}. ${heading.tag}: "${heading.text}"`);
    });

    // Scan all labels
    const labels = await page.$$eval('label', (elements: any[]) =>
      elements.map((el) => ({
        text: el.textContent?.trim() || 'N/A',
        htmlFor: el.getAttribute('for') || 'N/A',
      }))
    );

    console.log('\n10. LABELS:');
    labels.slice(0, 10).forEach((label, idx) => {
      console.log(`   ${idx + 1}. Text: "${label.text}", For: ${label.htmlFor}`);
    });

    console.log('\n========== SCAN COMPLETE ==========\n');

  } catch (error) {
    console.error('Error scanning elements:', error);
  } finally {
    await browser.close();
  }
}

// Run the scanner
scanWebElements();
