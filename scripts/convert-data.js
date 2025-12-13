// This script converts markdown files from Netlify CMS to JSON format
// It should be run during the build process

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

// Function to parse frontmatter from markdown files
function parseFrontMatter(content) {
  const frontMatterRegex = /^---\s*\n([\s\S]*?)\n---\s*(?:\n([\s\S]*))?$/;
  const match = content.match(frontMatterRegex);
  
  if (match) {
    const frontMatter = yaml.load(match[1]);
    const body = match[2];
    return { ...frontMatter, body };
  }
  
  return null;
}

// Convert products
function convertProducts() {
  const productsDir = path.join(__dirname, '..', '_data', 'products');
  const products = [];
  
  if (fs.existsSync(productsDir)) {
    const files = fs.readdirSync(productsDir);
    
    files.forEach(file => {
      if (file.endsWith('.md')) {
        const content = fs.readFileSync(path.join(productsDir, file), 'utf8');
        const product = parseFrontMatter(content);
        if (product) {
          products.push(product);
        }
      }
    });
  }
  
  return products;
}

// Convert deals
function convertDeals() {
  const dealsDir = path.join(__dirname, '..', '_data', 'deals');
  const deals = [];
  
  if (fs.existsSync(dealsDir)) {
    const files = fs.readdirSync(dealsDir);
    
    files.forEach(file => {
      if (file.endsWith('.md')) {
        const content = fs.readFileSync(path.join(dealsDir, file), 'utf8');
        const deal = parseFrontMatter(content);
        if (deal) {
          deals.push(deal);
        }
      }
    });
  }
  
  return deals;
}

// Generate the products.js file
function generateProductsJS() {
  const products = convertProducts();
  const deals = convertDeals();
  
  const outputPath = path.join(__dirname, '..', 'products.js');
  
  const content = `// Tara Computers – Product Data (Generated from CMS)
(function() {
  const productsData = ${JSON.stringify(products, null, 2)};
  
  // Make productsData globally accessible
  window.productsData = productsData;
  
  // Export for Node/CommonJS (optional)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = productsData;
  }
})();`;
  
  fs.writeFileSync(outputPath, content);
  console.log('Generated products.js from CMS data');
}

// Run the conversion
generateProductsJS();