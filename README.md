# SRM BFHL Frontend

Modern React application for visualizing node hierarchies.

## Tech Stack
- **React** with **TypeScript**
- **Vite** for fast builds
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Axios** for API requests

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Setup environment variables:
   Create a `.env` file in the root:
   ```env
   VITE_API_URL=http://localhost:4000
   ```

3. Run in development mode:
   ```bash
   npm run dev
   ```

## Features
- **Interactive Tree View**: Recursively visualizes hierarchies with expandable nodes.
- **Summary Cards**: Quick overview of trees, cycles, and depths.
- **Real-time Processing**: Fast feedback with loading states and error handling.
- **Responsive UI**: Optimized for both desktop and mobile.
