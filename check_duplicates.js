const fs = require('fs');
const swContent = fs.readFileSync('dist/sw.js', 'utf8');

// Extract all URLs from the precache array
const urlMatches = swContent.match(/\{url:"([^"]+)"[^}]+}/g) || [];
const urls = urlMatches.map(match => {
  const urlMatch = match.match(/url:"([^"]+)"/);
  return urlMatch ? urlMatch[1] : null;
}).filter(Boolean);

console.log(`Total URLs in precache: ${urls.length}`);

// Count duplicates
const countMap = {};
urls.forEach(url => {
  countMap[url] = (countMap[url] || 0) + 1;
});

const duplicates = Object.entries(countMap).filter(([url, count]) => count > 1);
console.log(`\nDuplicate URLs found: ${duplicates.length}`);
duplicates.forEach(([url, count]) => {
  console.log(`  ${url}: ${count} times`);
});

// Check specifically for image duplicates
const imageDuplicates = duplicates.filter(([url]) => 
  url.includes('.png') || url.includes('.jpg') || url.includes('.jpeg') || url.includes('.ico')
);
console.log(`\nImage duplicates: ${imageDuplicates.length}`);
