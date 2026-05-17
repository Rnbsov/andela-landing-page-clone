import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';

async function extractAndela() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });
  const page = await context.newPage();
  
  await page.goto('https://www.andela.com/', { waitUntil: 'networkidle' });
  
  // Take full page screenshot
  const screenshotDir = 'docs/design-references';
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }
  
  await page.screenshot({ 
    path: path.join(screenshotDir, 'andela-desktop.png'),
    fullPage: true 
  });
  
  // Extract global styles
  const globalData = await page.evaluate(() => {
    // Get computed styles for key elements
    const hero = document.querySelector('.hero, [class*="hero"], section:first-of-type');
    const h1 = document.querySelector('h1');
    const body = document.body;
    
    const getStyles = (el) => {
      if (!el) return null;
      const cs = window.getComputedStyle(el);
      return {
        fontFamily: cs.fontFamily,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        lineHeight: cs.lineHeight,
        letterSpacing: cs.letterSpacing,
        color: cs.color,
        backgroundColor: cs.backgroundColor,
        padding: cs.padding,
        margin: cs.margin,
      };
    };
    
    return {
      body: getStyles(body),
      h1: getStyles(h1),
      hero: getStyles(hero),
      fonts: [...new Set([...document.querySelectorAll('*')].slice(0, 100).map(el => window.getComputedStyle(el).fontFamily))],
      allImages: [...document.querySelectorAll('img')].map(img => ({
        src: img.src,
        alt: img.alt,
        width: img.naturalWidth,
        height: img.naturalHeight,
        className: img.className,
      })),
      svgs: [...document.querySelectorAll('svg')].length,
    };
  });
  
  fs.writeFileSync(
    path.join(screenshotDir, 'extraction-data.json'),
    JSON.stringify(globalData, null, 2)
  );
  
  // Extract hero section specifically
  const heroData = await page.evaluate(() => {
    const sections = [...document.querySelectorAll('section, div[class*="section"]')];
    const heroSection = sections[0];
    
    if (!heroSection) return null;
    
    const getAllStyles = (el, depth = 0) => {
      if (!el || depth > 3) return null;
      const cs = window.getComputedStyle(el);
      const styles = {};
      const props = [
        'fontSize', 'fontWeight', 'fontFamily', 'lineHeight', 'letterSpacing', 'color',
        'backgroundColor', 'padding', 'margin', 'width', 'height', 'maxWidth',
        'display', 'flexDirection', 'justifyContent', 'alignItems', 'gap',
        'borderRadius', 'border', 'boxShadow', 'position', 'zIndex'
      ];
      props.forEach(p => {
        const v = cs[p];
        if (v && v !== 'none' && v !== 'normal' && v !== 'auto' && v !== '0px' && v !== 'rgba(0, 0, 0, 0)') {
          styles[p] = v;
        }
      });
      
      const children = [...el.children];
      return {
        tag: el.tagName.toLowerCase(),
        className: el.className,
        text: el.textContent?.slice(0, 100),
        styles,
        children: children.slice(0, 10).map(c => getAllStyles(c, depth + 1)).filter(Boolean)
      };
    };
    
    return getAllStyles(heroSection);
  });
  
  fs.writeFileSync(
    path.join(screenshotDir, 'hero-section.json'),
    JSON.stringify(heroData, null, 2)
  );
  
  // Take mobile screenshot
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 }
  });
  const mobilePage = await mobileContext.newPage();
  await mobilePage.goto('https://www.andela.com/', { waitUntil: 'networkidle' });
  await mobilePage.screenshot({ 
    path: path.join(screenshotDir, 'andela-mobile.png'),
    fullPage: true 
  });
  
  await browser.close();
  console.log('Screenshots and data extracted!');
}

extractAndela().catch(console.error);
