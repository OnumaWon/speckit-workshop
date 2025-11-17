# Photo Album Organizer - Quickstart Guide

**Feature**: Photo Album Organizer  
**Branch**: `001-photo-album-organizer`  
**Last Updated**: 2025-11-17

## Prerequisites

- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher
- **Modern web browser**: Chrome, Firefox, Safari, or Edge

## Installation

### 1. Clone the repository (if not already done)

```bash
git clone <repository-url>
cd speckit-workshop
```

### 2. Checkout the feature branch

```bash
git checkout 001-photo-album-organizer
```

### 3. Install dependencies

```bash
cd photo-organizer
powershell -ExecutionPolicy Bypass -Command "npm install"
```

**Note**: If you encounter PowerShell execution policy errors, use the command above with `-ExecutionPolicy Bypass`.

## Running the Application

### Development Mode

Start the development server with hot-reload:

```bash
cd photo-organizer
powershell -ExecutionPolicy Bypass -Command "npm start"
```

The application will open in your default browser at:
```
http://localhost:5173
```

### Production Build

Create an optimized production build:

```bash
cd photo-organizer
powershell -ExecutionPolicy Bypass -Command "npm run build"
```

Preview the production build:

```bash
powershell -ExecutionPolicy Bypass -Command "npm run preview"
```

## Project Structure

```
photo-organizer/
├── src/
│   ├── components/       # React UI components
│   │   ├── Album.jsx
│   │   ├── AlbumGrid.jsx
│   │   ├── PhotoGrid.jsx
│   │   └── PhotoUpload.jsx
│   ├── pages/           # Page-level components
│   ├── services/        # Business logic and data access
│   │   └── db.js        # SQLite database adapter
│   ├── models/          # Data models
│   ├── utils/           # Utility functions
│   │   └── sampleData.js  # Sample data for testing
│   ├── App.jsx          # Main application component
│   └── main.jsx         # Application entry point
├── tests/
│   ├── integration/     # Integration tests
│   └── unit/            # Unit tests
├── index.html           # HTML entry point
├── package.json         # Dependencies and scripts
└── vite.config.js       # Vite configuration
```

## Key Features

1. **View Photo Albums**: Browse albums grouped by date on the main page
2. **View Photos**: Click an album to see photos in a tile layout
3. **Drag-and-Drop**: Re-organize albums by dragging them to new positions
4. **Persistence**: Album order is saved in local browser storage (SQLite via sql.js)

## Technology Stack

- **Framework**: React 18.2
- **Build Tool**: Vite 4.4
- **Database**: sql.js (client-side SQLite)
- **Drag & Drop**: react-dnd 16.0
- **Styling**: CSS (vanilla)
- **Date Formatting**: date-fns 2.30
- **Icons**: lucide-react 0.263

## Database

The application uses **sql.js** for client-side SQLite storage:

- Data is stored in browser localStorage
- No server-side database required
- No photos are uploaded to any server (client-side only)

### Database Schema

**Albums Table**:
- `id`: Integer (Primary Key)
- `title`: Text
- `date`: Text (ISO date format)
- `coverPhotoUrl`: Text
- `customOrder`: Integer (nullable)

**Photos Table**:
- `id`: Integer (Primary Key)
- `albumId`: Integer (Foreign Key → albums.id)
- `url`: Text
- `title`: Text (nullable)

## Sample Data

The application includes sample data for testing. Sample data is generated dynamically with:
- 12 albums spanning different months
- 5-25 photos per album
- Diverse photo categories (nature, city, people, animals, etc.)

Sample data is loaded on first application start.

## Troubleshooting

### PowerShell Execution Policy Error

**Problem**: `npm` command fails with "running scripts is disabled"

**Solution**: Use PowerShell with `-ExecutionPolicy Bypass`:
```bash
powershell -ExecutionPolicy Bypass -Command "npm install"
```

### Port Already in Use

**Problem**: Port 5173 is already in use

**Solution**: Kill the process using the port or specify a different port:
```bash
powershell -ExecutionPolicy Bypass -Command "npm start -- --port 5174"
```

### Browser Compatibility

**Problem**: Application doesn't work in older browsers

**Solution**: Use a modern browser:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Database Issues

**Problem**: Data not persisting or corrupted database

**Solution**: Clear localStorage and reload:
```javascript
// In browser console:
localStorage.clear();
location.reload();
```

## Development Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start development server with hot-reload |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build locally |
| `npm install` | Install all dependencies |

## Next Steps

1. **Run the application**: `npm start`
2. **Explore the interface**: Browse sample albums and photos
3. **Test drag-and-drop**: Re-organize albums on the main page
4. **Run tests** (when implemented): `npm test`

## Support

For issues or questions:
- Check the specification: `specs/001-photo-album-organizer/spec.md`
- Review the plan: `specs/001-photo-album-organizer/plan.md`
- See tasks: `specs/001-photo-album-organizer/tasks.md`

---

**Constitution Compliance**:
- ✅ Simplicity First: Minimal dependencies, vanilla CSS
- ✅ Client-Side Only: No server uploads, local storage only
- ✅ Performance First: Optimized for 100 albums × 500 photos
- ✅ Accessibility: Keyboard navigation supported
- ✅ Test-Driven: Manual tests defined for each user story
