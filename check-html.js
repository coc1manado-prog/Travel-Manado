const fs = require('fs');
const content = fs.readFileSync('jelajah-sulut.html', 'utf8');

console.log('Checking for common issues...');

// Check for console.log
if (content.includes('console.log')) {
  console.log('Found console.log statements - should be removed for production');
}

// Check for images without alt
const imgCount = (content.match(/<img/g) || []).length;
const altCount = (content.match(/alt=/g) || []).length;
if (imgCount > altCount) {
  console.log('Some images may be missing alt attributes');
}

// Check for broken internal links
const anchors = content.match(/id=\"[^\"]*\"/g) || [];
const anchorIds = anchors.map(a => a.replace(/id=\"|\"/g, ''));

const links = content.match(/href=\"#[^\"]*\"/g) || [];
links.forEach(link => {
  const id = link.replace(/href=\"#|\"/g, '');
  if (!anchorIds.includes(id)) {
    console.log('Broken internal link to #' + id);
  }
});

console.log('Basic checks completed.');