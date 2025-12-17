# FinDito

> Discover the best coffee shops, study spots, and hidden corners in your city. Curated by the community, for the community.

## 📋 Overview

FinDito is a modern web application built with Next.js that helps users discover and explore local gems in their city. The frontend provides an elegant, dark-themed interface for browsing coffee shops, tea houses, libraries, and other community-curated locations.

## ✨ Features

- **🎨 Modern Dark UI**: Sleek, dark-themed interface with smooth animations and gradients
- **🔍 Powerful Search**: Hero search bar with real-time search functionality
- **📚 Category Browsing**: Organized categories for different types of locations:
  - ☕ Coffee Shops
  - 🍵 Tea Houses
  - 🍔 Fast Food
  - ❤️ Date Spots
  - 📖 Libraries
  - 🚀 Beginner's Guide
- **📱 Responsive Design**: Optimized for all screen sizes
- **📰 Changelog**: Stay updated with latest changes and news
- **📖 Interactive Wiki**: Detailed guides with table of contents and search
- **🎯 SEO Optimized**: Proper meta tags and semantic HTML

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) 16.0.10 (App Router)
- **UI Library**: [React](https://react.dev/) 19.2.1
- **Styling**: [TailwindCSS](https://tailwindcss.com/) 4.0
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: [@tailwindcss/typography](https://tailwindcss.com/docs/typography-plugin)
- **Markdown Rendering**:
  - [react-markdown](https://github.com/remarkjs/react-markdown)
  - [remark-gfm](https://github.com/remarkjs/remark-gfm) (GitHub Flavored Markdown)
  - [rehype-slug](https://github.com/rehypejs/rehype-slug) (Heading IDs for anchor links)
- **Font**: Geist Sans & Geist Mono

## Getting Started

### Prerequisites

- **Node.js**: 18.x or higher
- **npm**: 9.x or higher

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/adam-ctrlc/findito.git
   cd FinDito/frontend
   ```

   or you can

   ```bash
   git clone https://github.com/adam-ctrlc/findito.git .
   ```

   to download without the FinDito folder

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 🎨 Design System

### Color Palette

The application uses a dark theme with accent colors:

- **Background**: `#0f0f0f`
- **Surface**: `#161616`, `#202020`
- **Text**: Zinc color scale (100-800)
- **Primary Accent**: Cyan (400-500)
- **Category Accents**:
  - Amber (Coffee)
  - Emerald (Tea)
  - Orange (Fast Food)
  - Rose (Date Spots)
  - Blue (Libraries)
  - Cyan (Guides)

### Typography

- **Sans Serif**: Geist Sans (variable font)
- **Monospace**: Geist Mono (variable font)

## 🧩 Key Components

### SearchBar Component

Reusable search component with two variants:

- `hero`: Large search bar for homepage
- `default`: Compact search bar for wiki pages

### Wiki Components

- **WikiPage**: Main wiki layout with sidebar navigation
- **TableOfContents**: Auto-generated TOC from markdown headings
- **DiscoverySection**: Alphabetically sorted discovery links

## 📝 Content Management

Content is stored as markdown files in the `/src/content/` directory. The application uses:

- **react-markdown** for rendering
- **remark-gfm** for GitHub Flavored Markdown support
- **rehype-slug** for automatic heading IDs

## 🔧 Configuration

### Next.js Config

Located in `next.config.mjs` - handles build and runtime configuration.

### Tailwind Config

TailwindCSS 4.0 with PostCSS configuration for modern CSS processing.

### ESLint Config

ESLint configuration with Next.js recommended rules.

## 🌐 Routes

- `/` - Homepage with hero and category grid
- `/guide` - Main guide page
- `/guide/[category]` - Category-specific guides
- `/search` - Search results page
- `/news` - Changelog/news updates

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## 📧 Contact

For questions or support, please open an issue on GitHub.
