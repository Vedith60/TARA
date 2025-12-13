// Script to migrate existing products.js data to Netlify CMS markdown format

const fs = require('fs');
const path = require('path');

// Read the existing products data
const productsJsPath = path.join(__dirname, '..', 'products.js');
let productsJsContent = fs.readFileSync(productsJsPath, 'utf8');

// Extract the products array from the file
// This is a simple approach - in a real scenario, you might want to use a proper parser
const productsArrayMatch = productsJsContent.match(/const productsData = (\[[\s\S]*?\]);/);
if (!productsArrayMatch) {
  console.error('Could not find productsData array in products.js');
  process.exit(1);
}

// Evaluate the products array (be careful with eval in production!)
let productsData;
try {
  // Replace the IIFE wrapper and export statements with just the array
  const cleanedContent = productsArrayMatch[1]
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
    .replace(/\/\/.*$/gm, ''); // Remove single line comments
  
  // Add module exports to make it valid JavaScript
  const fullScript = `
    const productsData = ${cleanedContent};
    module.exports = productsData;
  `;
  
  // Write temporary file and require it
  const tempPath = path.join(__dirname, 'temp-products.js');
  fs.writeFileSync(tempPath, fullScript);
  productsData = require('./temp-products.js');
  fs.unlinkSync(tempPath); // Clean up
} catch (error) {
  console.error('Error parsing products data:', error);
  process.exit(1);
}

// Create the _data/products directory if it doesn't exist
const productsDir = path.join(__dirname, '..', '_data', 'products');
if (!fs.existsSync(productsDir)) {
  fs.mkdirSync(productsDir, { recursive: true });
}

// Convert each product to markdown format
productsData.forEach((product, index) => {
  // Create a slug for the filename
  const slug = product.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || `product-${index}`;
  
  // Create the markdown content
  const markdownContent = `---
id: "${product.id}"
name: "${product.name}"
category: "${product.category}"
brand: "${product.brand}"
type: "${product.type}"
price: ${product.price}
rating: ${product.rating}
inStock: ${product.inStock ? 'true' : 'false'}
// Escape special characters in meta field
meta: "${(product.meta || '').replace(/•/g, '-')}
image: "${product.image}"
images:${product.images ? '\n' + product.images.map(img => `  - "${img}"`).join('\n') : ' []'}
description: "${product.description || ''}"
features:${product.features ? '\n' + product.features.map(feature => `  - "${feature}"`).join('\n') : ' []'}
reviews:${product.reviews && product.reviews.length > 0 ? '\n' + product.reviews.map(review => `  - id: ${review.id}
    userName: "${review.userName}"
    rating: ${review.rating}
    date: "${review.date}"
    comment: "${review.comment}"`).join('\n') : ' []'}
---`;

  // Write the markdown file
  const fileName = `${slug}.md`;
  const filePath = path.join(productsDir, fileName);
  
  fs.writeFileSync(filePath, markdownContent);
  console.log(`Created ${fileName}`);
});

console.log(`Migration complete! Converted ${productsData.length} products to CMS format.`);
console.log('You can now manage your products through the Netlify CMS at /admin');