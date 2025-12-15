# Merche Product Builder

A modern, interactive product mockup builder that enables users to place logos on product images with precision controls. Built as a proof of concept for creating branded product visualizations.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss)

## ✨ Features

### Single Product Builder
- **Quick Start Template** - Get started instantly with a pre-loaded backpack product
- **Custom Product Upload** - Upload any product image to use as your base
- **Logo Placement** - Drag, resize, and rotate your logo with precision
- **Interactive Canvas Controls** - Fine-tune opacity, size, and rotation via sliders
- **Quick Actions** - Flip horizontal/vertical, rotate 90°, reset position
- **Preview & Download** - View your final mockup and download as high-quality PNG

### Project Builder (Batch Mode)
- **Multi-Product Upload** - Upload multiple product images at once
- **Multi-Logo Support** - Add multiple logos to your project
- **Product Variants** - Create multiple variants combining different products with different logos
- **Progress Tracking** - Visual status indicators (Complete, In Progress, Pending)
- **Collection Preview** - Review all completed variants before download
- **Persistent State** - Projects are saved locally, continue where you left off

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| [Next.js 16](https://nextjs.org/) | React framework with App Router |
| [React 19](https://react.dev/) | UI library |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling |
| [Konva](https://konvajs.org/) / [React-Konva](https://konvajs.org/docs/react/) | Canvas manipulation |
| [Zustand](https://zustand-demo.pmnd.rs/) | State management |
| [shadcn/ui](https://ui.shadcn.com/) | UI components |
| [Radix UI](https://www.radix-ui.com/) | Accessible primitives |

## 📁 Project Structure

```
├── app/
│   ├── page.tsx                    # Landing page - choose builder mode
│   ├── upload/                     # Single product upload
│   ├── logo/                       # Logo upload for single product
│   ├── builder/                    # Single product canvas builder
│   └── project/                    # Project (batch) builder
│       ├── page.tsx                # Project landing - new/continue
│       ├── products/               # Multi-product upload
│       ├── logos/                  # Multi-logo upload
│       ├── builder/                # Variant creation & editing
│       │   └── [productId]/        # Individual variant editor
│       └── preview/                # Collection preview & download
├── components/
│   ├── ui/                         # shadcn/ui components
│   ├── product-canvas.tsx          # Konva canvas for single product
│   ├── project-canvas.tsx          # Konva canvas for project variants
│   ├── canvas-controls.tsx         # Logo transformation controls
│   ├── preview-modal.tsx           # Download preview dialog
│   ├── image-uploader.tsx          # Single file uploader
│   └── multi-image-uploader.tsx    # Multi-file uploader
├── lib/
│   ├── image-store.ts              # Zustand store for single product
│   ├── project-store.ts            # Zustand store for projects (persisted)
│   └── utils.ts                    # Utility functions
└── public/                         # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd merche-product-builder-poc

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 📖 Usage Guide

### Single Product Mode

1. **Choose Mode** - From the landing page, select "Quick Start" (template) or "Upload Your Product"
2. **Upload Logo** - Add your logo image (PNG with transparency recommended)
3. **Position Logo** - Use the interactive canvas to:
   - **Drag** - Click and drag to move the logo
   - **Resize** - Drag corners to scale
   - **Rotate** - Use the rotation handle or slider
   - **Fine-tune** - Adjust opacity, size, rotation via controls panel
4. **Preview** - Click "Preview Product" to see the final result
5. **Download** - Save your mockup as a PNG file

### Project Builder Mode

1. **Start Project** - Click "Project Builder" → "Start New Project"
2. **Upload Products** - Add all your product images (supports batch upload)
3. **Upload Logos** - Add your brand logos
4. **Create Variants** - Click the + button on products to create variants
5. **Assign Logos** - Select a logo for each variant
6. **Position & Save** - Adjust logo placement, then save each variant
7. **Preview Collection** - Review all completed mockups
8. **Download** - Export individual images or the entire collection

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## 🎨 Customization

### Adding New Templates
Add template product URLs in `lib/image-store.ts`:

```typescript
export const TEMPLATE_PRODUCT_URL = "your-product-image-url";
```

### Modifying Default Logo Transform
Edit the default position/scale in `lib/image-store.ts` or `lib/project-store.ts`:

```typescript
const defaultLogoTransform: LogoTransform = {
  x: 100,
  y: 100,
  scaleX: 1,
  scaleY: 1,
  rotation: 0,
  opacity: 1,
};
```

## 📝 Notes

- **Canvas Export** - Images are exported at 2x resolution for high quality
- **Local Storage** - Project data is persisted in browser localStorage
- **Image Proxy** - External images are proxied through `/api/proxy-image` to avoid CORS/tainted canvas issues
- **Transparent Logos** - PNG logos with transparency are recommended for best results

## 📄 License

This project is a proof of concept.

---

Built with ❤️ using Next.js and React-Konva
