# Photo Album Organizer

A lightweight, client-side photo organization application that allows you to view photo albums grouped by date and reorganize them using drag-and-drop functionality.

## Features

✨ **View Photo Albums** - Browse all your photo albums organized by month  
📅 **Date Grouping** - Albums automatically grouped by creation month (e.g., "November 2025")  
🎯 **Drag & Drop** - Easily reorganize albums with intuitive drag-and-drop  
💾 **Client-Side Storage** - All data stored locally using SQLite (sql.js) with localStorage persistence  
🚀 **Performance** - Optimized for fast loading (<2s) even with large datasets  
♿ **Accessible** - Full keyboard navigation and screen reader support  
📱 **Responsive** - Works seamlessly on desktop, tablet, and mobile devices  

## Quick Start

### Prerequisites

- Node.js 16+ and npm installed
- Modern web browser (Chrome, Firefox, Safari, or Edge)

### Installation

1. **Clone the repository** (or navigate to the project folder):
   ```bash
   cd photo-organizer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser**:
   Navigate to `http://localhost:5173` (Vite's default port)

The app will automatically seed sample data on first load if no albums exist.

## Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server with hot-reload |
| `npm run build` | Build production bundle to `dist/` folder |
| `npm run preview` | Preview production build locally |
| `npm test` | Run tests in watch mode |
| `npm run test:ui` | Run tests with Vitest UI |
| `npm run test:coverage` | Generate test coverage report |

### Project Structure

```
photo-organizer/
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Album.jsx       # Individual album tile
│   │   ├── AlbumGrid.jsx   # Album grid with month grouping
│   │   ├── PhotoGrid.jsx   # Photo gallery grid
│   │   └── *.css           # Component-specific styles
│   ├── pages/              # Page-level components
│   │   ├── AlbumsPage.jsx  # Main albums view
│   │   └── *.css           # Page-specific styles
│   ├── services/           # Business logic layer
│   │   ├── db.js           # Database adapter (sql.js)
│   │   ├── albumService.js # Album CRUD operations
│   │   └── photoService.js # Photo CRUD operations
│   ├── models/             # Data models
│   │   ├── album.js        # Album entity
│   │   └── photo.js        # Photo entity
│   ├── utils/              # Utility functions
│   │   └── sampleData.js   # Sample data for testing
│   ├── App.jsx             # Root application component
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles
├── tests/
│   ├── integration/        # Integration tests
│   ├── unit/               # Unit tests
│   └── setup.js            # Test configuration
├── index.html              # HTML entry point
├── vite.config.js          # Vite configuration
├── vitest.config.js        # Vitest test configuration
└── package.json            # Project dependencies
```

### Technology Stack

- **Frontend Framework**: React 18.2
- **Build Tool**: Vite 4.4
- **Database**: sql.js 1.8.0 (SQLite compiled to WebAssembly)
- **Drag & Drop**: react-dnd 16.0.1 with HTML5Backend
- **Date Utilities**: date-fns 2.30.0
- **Icons**: lucide-react 0.263.1
- **Testing**: Vitest 0.34.0 with jsdom
- **Storage**: localStorage for database persistence

### Architecture

The application follows a layered architecture:

```
Pages → Components → Services → Data Access → Storage
  ↓         ↓          ↓           ↓            ↓
AlbumsPage  Album   albumService  db.js    localStorage
            AlbumGrid photoService
            PhotoGrid
```

**Key Principles**:
1. **Simplicity First** - Use vanilla JS/CSS where possible
2. **Client-Side Only** - No server communication required
3. **Performance First** - Lazy loading, optimistic updates
4. **Accessibility** - WCAG 2.1 AA compliant
5. **Test-Driven Quality** - Comprehensive test coverage

## Usage

### Viewing Albums

1. Launch the app - albums are automatically loaded and grouped by month
2. Scroll through albums organized chronologically (most recent first)
3. Each album displays:
   - Cover photo (or placeholder if none)
   - Album title
   - Creation date

### Drag & Drop Reordering

1. Click and hold an album tile
2. Drag it to a new position
3. Release to drop - the new order is automatically saved
4. Refresh the page to verify persistence

### Keyboard Navigation

- **Tab**: Navigate between albums
- **Enter/Space**: Select an album (view details - coming soon)
- **Arrow Keys**: Navigate within drag-and-drop operations
- **Esc**: Cancel drag operation

### Accessibility Features

- ✅ Full keyboard navigation support
- ✅ ARIA labels and roles for screen readers
- ✅ High contrast focus indicators
- ✅ Semantic HTML structure
- ✅ Alternative text for images
- ✅ Status announcements for loading/error states

## Data Model

### Album Entity

```typescript
{
  id: number;              // Auto-increment primary key
  title: string;           // Album name (e.g., "Summer Vacation 2025")
  date: string;            // ISO 8601 date (YYYY-MM-DD)
  coverPhotoUrl: string;   // URL to cover photo (nullable)
  customOrder: number;     // User-defined sort order (nullable)
}
```

### Photo Entity

```typescript
{
  id: number;              // Auto-increment primary key
  albumId: number;         // Foreign key to albums table
  url: string;             // Photo URL
  title: string;           // Photo caption/title
}
```

### Database Schema

```sql
CREATE TABLE albums (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  date TEXT NOT NULL,
  coverPhotoUrl TEXT,
  customOrder INTEGER
);

CREATE TABLE photos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  albumId INTEGER NOT NULL,
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  FOREIGN KEY (albumId) REFERENCES albums (id)
);
```

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

### Test Categories

1. **Unit Tests** (`tests/unit/`)
   - Service methods (albumService, photoService)
   - Component rendering (Album, AlbumGrid, PhotoGrid)
   - Data models and utilities

2. **Integration Tests** (`tests/integration/`)
   - Database initialization and persistence
   - Drag-and-drop order saving
   - Navigation flows

3. **Performance Tests** (`tests/integration/performance.test.js`)
   - Large dataset handling (100 albums × 500 photos)
   - Page load time verification (<2s target)

4. **Manual Tests** (`specs/001-photo-album-organizer/tests/`)
   - User Story 1: View Albums (`US1_manual.md`)
   - User Story 2: View Photos (coming soon)
   - User Story 3: Reorganize Albums (coming soon)

### Test Coverage Goals

- **Services**: 90%
- **Models**: 100%
- **Data Access**: 90%
- **Components**: 80%
- **Overall**: 80%

## Performance

The application is optimized for performance:

- **Page Load**: <2 seconds (SC-004)
- **Large Datasets**: Handles 100 albums × 500 photos without degradation (SC-002)
- **Lazy Loading**: Images load on-demand
- **Optimistic Updates**: UI updates immediately, persists asynchronously
- **Efficient Rendering**: React memoization for album tiles

## Troubleshooting

### Albums Not Loading

1. **Check browser console** for errors
2. **Clear localStorage**: Open DevTools → Application → Storage → Clear Site Data
3. **Refresh the page** - sample data will re-seed automatically
4. **Try incognito mode** to rule out extension conflicts

### Drag & Drop Not Working

1. **Verify browser support** - requires modern browser with HTML5 drag API
2. **Check for JavaScript errors** in console
3. **Disable browser extensions** that might interfere with drag events
4. **Try a different browser** to isolate the issue

### Performance Issues

1. **Check dataset size** - very large datasets (>1000 albums) may need optimization
2. **Clear browser cache** - old cached data may slow loading
3. **Close other tabs** - reduce memory pressure
4. **Update browser** to latest version

### Database Errors

1. **Clear localStorage** - corrupted database can be reset
2. **Check browser compatibility** - sql.js requires WebAssembly support
3. **Verify localStorage quota** - browsers limit storage size (usually 5-10MB)

## Deployment

### Build for Production

```bash
npm run build
```

This creates optimized files in the `dist/` folder.

### Deployment Options

#### 1. Static Hosting (Recommended)

Deploy to any static hosting service:

- **Netlify**: Drag `dist/` folder to Netlify dashboard
- **Vercel**: `vercel deploy` from project root
- **GitHub Pages**: 
  ```bash
  npm run build
  git subtree push --prefix dist origin gh-pages
  ```
- **AWS S3**: Upload `dist/` contents to S3 bucket with static hosting

#### 2. Local Preview

```bash
npm run preview
```

Serves production build at `http://localhost:4173`

### Environment Variables

None required - the app is fully client-side with no API keys or secrets.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Requirements**:
- ES2022 JavaScript support
- WebAssembly (for sql.js)
- localStorage API
- HTML5 Drag & Drop API

## Contributing

This is a specification-driven development project. To contribute:

1. Review specification: `specs/001-photo-album-organizer/spec.md`
2. Check implementation plan: `specs/001-photo-album-organizer/plan.md`
3. Follow task breakdown: `specs/001-photo-album-organizer/tasks.md`
4. Run tests before submitting changes
5. Ensure accessibility standards are maintained

## License

This project is for educational and demonstration purposes.

## Support

For issues or questions:
1. Check this README and the troubleshooting section
2. Review the specification documents in `specs/001-photo-album-organizer/`
3. Check browser console for error messages
4. Try the manual test scripts in `specs/001-photo-album-organizer/tests/`

## Roadmap

### Completed Features ✅

- [x] View photo albums grouped by month
- [x] Drag-and-drop album reordering
- [x] Client-side SQLite storage with localStorage persistence
- [x] Responsive design (mobile, tablet, desktop)
- [x] Accessibility (keyboard navigation, ARIA labels)
- [x] Sample data seeding
- [x] Test infrastructure (Vitest)

### Upcoming Features 🚧

- [ ] View photos within an album (User Story 2)
- [ ] Album detail page with photo gallery
- [ ] Photo lightbox/modal for full-size viewing
- [ ] Search and filter albums
- [ ] Photo upload functionality
- [ ] Album creation and editing
- [ ] Photo tagging and metadata
- [ ] Export/import functionality
- [ ] Performance optimization for very large datasets
- [ ] Comprehensive unit and integration tests

---

**Version**: 1.0.0  
**Last Updated**: November 17, 2025  
**Branch**: `001-photo-album-organizer`
