#!/usr/bin/env node
// extract-assets.mjs
// Extracts image URLs and design tokens from the Andela website HTML

import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '..', 'public');

// Read the HTML file if it exists, or fetch from URL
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

async function extractAndDownload() {
  console.log('Fetching Andela website...');
  const html = await fetchUrl(url);
  
  // Extract all image URLs
  const imgRegex = /src="(https:\/\/cdn\.prod\.website-files\.com\/[^"]+\.(?:png|jpg|jpeg|webp|gif|svg))"/gi;
  const imgUrls = [...html.matchAll(imgRegex)].map(m => m[1]);
  
  // Extract srcset images
  const srcsetRegex = /srcset="([^"]+)"/gi;
  const srcsetMatches = [...html.matchAll(srcsetRegex)];
  for (const match of srcsetMatches) {
    const urls = match[1].split(',').map(s => s.trim().split(' ')[0]);
    imgUrls.push(...urls);
  }
  
  // Deduplicate
  const uniqueUrls = [...new Set(imgUrls)];
  console.log(`Found ${uniqueUrls.length} unique images`);
  
  // Extract CSS colors
  const colorRegex = /#[0-9a-fA-F]{3,8}/g;
  const colors = [...html.matchAll(colorRegex)].map(m => m[0]);
  const uniqueColors = [...new Set(colors)];
  console.log('Colors found:', uniqueColors.slice(0, 20));
  
  // Extract font families
  const fontRegex = /font-family:\s*([^;]+)/gi;
  const fonts = [...html.matchAll(fontRegex)].map(m => m[1].trim());
  console.log('Fonts found:', [...new Set(fonts)]);
  
  // Download images
  const imagesDir = path.join(publicDir, 'images');
  fs.mkdirSync(imagesDir, { recursive: true });
  
  let downloaded = 0;
  const batchSize = 4;
  
  for (let i = 0; i < uniqueUrls.length; i += batchSize) {
    const batch = uniqueUrls.slice(i, i + batchSize);
    await Promise.all(batch.map(async (imgUrl) => {
      try {
        const filename = path.basename(imgUrl.split('?')[0]);
        const filepath = path.join(imagesDir, filename);
        
        if (fs.existsSync(filepath)) {
          console.log(`Skipping existing: ${filename}`);
          return;
        }
        
        await new Promise((resolve, reject) => {
          https.get(imgUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
            if (res.statusCode !== 200) {
              reject(new Error(`Status ${res.statusCode}`));
              return;
            }
            const file = fs.createWriteStream(filepath);
            res.pipe(file);
            file.on('finish', () => {
              file.close();
              downloaded++;
              console.log(`Downloaded: ${filename}`);
              resolve();
            });
          }).on('error', reject);
        });
      } catch (err) {
        console.error(`Failed to download ${imgUrl}: ${err.message}`);
      }
    }));
  }
  
  console.log(`\nDownloaded ${downloaded} images to ${imagesDir}`);
  console.log(`\nUnique colors: ${uniqueColors.length}`);
  console.log(uniqueColors.join('\n'));
}

extractAndDownload().catch(console.error);
