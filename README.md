# Tara Computers Website with Netlify CMS

This repository contains the Tara Computers e-commerce website with Netlify CMS integration for easy content management.

## Features

- Static website built with HTML, CSS (Tailwind), and JavaScript
- Netlify CMS for managing products, deals, and other content
- WhatsApp integration for orders and inquiries
- Responsive design for all devices
- Lazy loading for improved performance

## Getting Started

### Prerequisites

- Node.js installed
- A Netlify account (for deployment and CMS)

### Installation

1. Clone this repository
2. Install dependencies:
   ```
   npm install
   ```

3. Migrate existing data (one-time only):
   ```
   npm run migrate
   ```

### Local Development

To run the site locally:
```
npm run dev
```

This will:
1. Convert CMS data (markdown files) to JSON
2. Start a local development server

### Building for Production

To build the site for production:
```
npm run build
```

This converts all CMS data to the JSON format used by the frontend.

## Using Netlify CMS

### Initial Setup

1. Deploy your site to Netlify
2. Enable Identity in the Netlify dashboard under "Site settings" → "Identity"
3. Enable Git Gateway under "Services" tab in Identity settings
4. Add yourself as a user (you'll receive an invitation email)

### Accessing the CMS

1. Go to `your-site-url/admin` 
2. Log in with your credentials
3. Start managing your content!

### Managing Content

#### Products
- Navigate to the "Products" collection in the CMS
- Create new products by clicking "New Product"
- Edit existing products by clicking on them
- All product fields are customizable:
  - Basic info (name, category, brand, etc.)
  - Pricing and inventory
  - Images (upload directly in the CMS)
  - Descriptions and features
  - Customer reviews

#### Deals
- Navigate to the "Deals" collection in the CMS
- Create new deals by clicking "New Deal"
- Link deals to existing products using the product ID
- Set pricing and discount information

## Directory Structure

```
├── admin/                 # Netlify CMS admin interface
│   ├── config.yml         # CMS configuration
│   └── index.html         # Admin interface entry point
├── _data/                 # CMS data files (markdown)
│   ├── products/          # Product data files
│   └── deals/             # Deal data files
├── assets/                # Images and other static assets
│   └── images/
├── scripts/               # Build scripts
│   └── convert-data.js    # Converts CMS data to JSON
├── index.html             # Homepage
├── products.html          # Products listing page
├── product-detail.html    # Product detail page
├── about.html             # About page
├── contact.html           # Contact page
├── products.js            # Generated product data (from CMS)
├── script.js              # Main JavaScript functionality
├── styles.css             # Custom styles
└── sw.js                  # Service worker for offline support
```

## Deployment

1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Netlify will automatically deploy your site

The build command is set to `npm run build` which processes the CMS data.

## Support

For any issues or questions, please contact the development team.