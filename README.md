# Brew & Bean Coffee Shop

A modern coffee shop website built with Next.js, Redux Toolkit, and React Lucide icons.

## Features

- ☕ Interactive coffee menu with categories
- 🔍 Search functionality for drinks and pastries
- 🛒 Shopping cart with add/remove items
- 🌡️ Temperature indicators for hot/cold drinks
- 📱 Responsive design with coffee shop aesthetics
- 🎨 Modern UI with coffee-themed colors
- 🔄 State management with Redux Toolkit
- ⚡ Fast performance with Next.js

## Tech Stack

- **Frontend**: Next.js 14, React 18
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS with custom coffee color palette
- **Icons**: Lucide React
- **Language**: JavaScript (no TypeScript)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── layout.js       # Root layout with Redux Provider
│   ├── page.js         # Main page component
│   └── globals.css     # Global styles with coffee theme
├── components/         # Reusable components
│   └── ui/            # UI components
│       ├── Button.js
│       ├── Card.js
│       └── SearchInput.js
├── store/             # Redux store
│   ├── index.js       # Store configuration
│   └── slices/        # Redux slices
│       ├── menu-slice.js
│       └── cart-slice.js
data/
└── menu.json          # Coffee shop menu data
```

## Components

### UI Components

- **Button**: Reusable button with coffee-themed variants (primary, secondary, coffee, outline)
- **Card**: Flexible card component with coffee shop specific features
- **SearchInput**: Search input with coffee icon
- **MenuItemCard**: Specialized card for coffee shop items with temperature indicators

### Redux Slices

- **menu-slice**: Manages coffee shop menu items state
- **cart-slice**: Handles shopping cart operations

## Coffee Shop Features

### Menu Categories
- **Coffee**: Espresso, Cappuccino, Latte, Americano, Mocha
- **Cold Coffee**: Cold Brew, Iced Latte, Frappuccino
- **Tea**: Green Tea, Chai Latte
- **Pastries**: Croissant, Blueberry Muffin, Chocolate Chip Cookie
- **Beverages**: Fresh Orange Juice
- **Healthy Options**: Smoothie Bowl

### Special Features
- Temperature indicators for hot/cold drinks
- Category badges with coffee icons
- Rating and preparation time display
- Size information for drinks
- Ingredient lists
- Coffee shop branding and colors

### Design Elements
- Coffee-themed color palette (browns, creams, warm tones)
- Custom scrollbar styling
- Smooth transitions and hover effects
- Responsive grid layout
- Hero section with coffee shop branding
- Footer with store information

## Environment Variables

Create a `.env.local` file in the root directory:

```
NEXT_PUBLIC_APP_NAME=Brew & Bean Coffee Shop
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Coffee Shop Branding

- **Name**: Brew & Bean
- **Tagline**: Artisan Coffee Shop
- **Colors**: Coffee browns (#8b7355) and cream tones (#fefdfb)
- **Typography**: Inter font family
- **Style**: Modern, warm, and inviting

## Contributing

1. Follow the naming conventions:
   - Components: PascalCase
   - Functions & hooks: camelCase
   - Files & folders: kebab-case

2. Keep code clean and modular
3. Test before pushing to main
4. Use clear commit messages
5. Maintain coffee shop theme consistency

## License

MIT License