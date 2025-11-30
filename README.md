# ✨ QR-Genie

A modern, beautiful QR code generator and scanner built with React and TailwindCSS featuring a nature-inspired glassmorphism design.

## Features

- **Generate QR Codes** - Create QR codes from any text or URL
- **Scan QR Codes** - Use your device camera to scan and decode QR codes
- **Download** - Save generated QR codes as PNG images
- **Copy to Clipboard** - Quick copy functionality for text and scan results
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Modern UI** - Glassmorphism design with smooth animations

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **qrcode** - QR code generation
- **html5-qrcode** - Camera-based QR scanning

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Light Yellow | `#F0E491` | Background gradient start |
| Olive Yellow-Green | `#BBC863` | Button gradients, accents |
| Natural Green | `#658C58` | Body text, borders |
| Deep Forest Green | `#31694E` | Titles, primary text |

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd kiro-w1

# Install dependencies
npm install

# Start development server
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run test` | Run tests |

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Generator.jsx    # QR code generator component
│   │   └── Scanner.jsx      # QR code scanner component
│   ├── App.jsx              # Main application component
│   ├── index.css            # Global styles & Tailwind config
│   └── main.jsx             # Application entry point
├── tailwind.config.cjs      # Tailwind configuration
├── vite.config.js           # Vite configuration
└── package.json
```

## Usage

### Generate QR Code
1. Navigate to the **Generate** tab
2. Enter your text or URL in the textarea
3. Click **Generate** to create the QR code
4. Download or share the generated code

### Scan QR Code
1. Navigate to the **Scan** tab
2. Click **Start Camera** to activate your device camera
3. Point the camera at a QR code
4. The decoded content will appear automatically
5. Copy the result or open links directly

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

