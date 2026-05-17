#!/usr/bin/env node
// extract-structure.mjs
// Extracts page structure and text content from Andela HTML

import https from 'https';
import fs from 'fs';

const url = 'https://www.andela.com';

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetchUrl(res.headers.location).then(resolve).catch(reject);
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function extractStructure() {
  const html = await fetchUrl(url);
  
  // Save full HTML for analysis
  fs.writeFileSync('/tmp/andela.html', html);
  
  // Extract main sections
  const sectionRegex = /<section[^>]*class="([^"]*)"[^>]*>/gi;
  const sections = [...html.matchAll(sectionRegex)].map(m => ({
    class: m[1]
  }));
  console.log('Sections found:', sections.length);
  
  // Extract all h1, h2, h3, p text
  const textRegex = /<(h[1-6]|p)[^>]*>([^<]+)<\/\1>/gi;
  const texts = [...html.matchAll(textRegex)].map(m => ({
    tag: m[1],
    text: m[2].trim()
  })).filter(t => t.text.length > 0);
  
  console.log('\n=== HEADINGS & TEXT ===');
  texts.slice(0, 50).forEach(t => {
    console.log(`${t.tag}: ${t.text.substring(0, 100)}`);
  });
  
  // Extract class names related to colors
  const colorClassRegex = /class="([^"]*(?:text-|bg-|color-|background-)[^"]*)"/gi;
  const colorClasses = [...html.matchAll(colorClassRegex)].map(m => m[1]);
  console.log('\n=== COLOR CLASSES ===');
  [...new Set(colorClasses)].slice(0, 20).forEach(c => console.log(c));
  
  // Extract font families from inline styles
  const fontRegex = /font-family:\s*([^;"]+)/gi;
  const fonts = [...html.matchAll(fontRegex)].map(m => m[1].trim());
  console.log('\n=== FONT FAMILIES ===');
  [...new Set(fonts)].forEach(f => console.log(f));
}

extractStructure().catch(console.error);
