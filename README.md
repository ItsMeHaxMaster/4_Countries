# 4 Countries

A React application that displays detailed country information using the REST Countries API. The app fetches and displays data about countries including their flag, capital, region, population, borders, and currency.

## Features

- 🌍 Fetch country data from REST Countries API
- 🏳️ Display country flags
- 📊 Show detailed information (capital, region, population)
- 💱 Display currency information with symbols
- 🗺️ Show bordering countries
- ⚛️ Built with React 19 and Vite

## Tech Stack

- **React** 19.2.0 - UI library
- **Vite** 7.2.4 - Build tool and dev server
- **Axios** 1.13.2 - HTTP client for API requests
- **ESLint** - Code linting

## Installation

1. Clone the repository:

```bash
git clone https://github.com/ItsMeHaxMaster/4_Countries.git
cd 4_Countries
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to the local development URL (typically `http://localhost:5173`)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
4_Countries/
├── src/
│   ├── components/
│   │   ├── Card.jsx        # Country card component
│   │   └── Card.css        # Card styling
│   ├── App.jsx             # Main application component
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── eslint.config.js        # ESLint configuration
```

## API

This project uses the [REST Countries API](https://restcountries.com/) to fetch country data.

Current endpoint: `https://restcountries.com/v3.1/alpha/hu` (Hungary)

## Component Overview

### Card Component

Displays individual country information including:

- Country flag (SVG)
- Country name
- Capital city
- Region
- Population (formatted with locale)
- Bordering countries
- Currency with symbol

## License

This project is private and not licensed for public use.

## Author

ItsMeHaxMaster
