# Data Model: Photo Album Organizer

**Feature**: Photo Album Organizer  
**Branch**: `001-photo-album-organizer`  
**Created**: 2025-11-17  
**Last Updated**: 2025-11-17

## Overview

This document describes the data entities, their attributes, relationships, and storage implementation for the Photo Album Organizer application. The application uses client-side SQLite (sql.js) for data persistence via localStorage.

## Entity Relationship Diagram

```
┌─────────────────┐
│     Album       │
├─────────────────┤
│ id (PK)         │
│ title           │
│ date            │
│ coverPhotoUrl   │
│ customOrder     │
└────────┬────────┘
         │
         │ 1:N
         │
         ▼
┌─────────────────┐
│     Photo       │
├─────────────────┤
│ id (PK)         │
│ albumId (FK)    │
│ url             │
│ title           │
└─────────────────┘
```

## Entities

### Album

Represents a collection of photos organized by date.

**Purpose**: Group related photos together with metadata for display and organization.

**Attributes**:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY, AUTO INCREMENT | Unique identifier for the album |
| `title` | TEXT | NOT NULL | Display name of the album (e.g., "Summer Vacation 2025") |
| `date` | TEXT | NOT NULL | ISO 8601 date string (YYYY-MM-DD) representing when the album was created |
| `coverPhotoUrl` | TEXT | NULLABLE | URL to the cover photo for album thumbnail display |
| `customOrder` | INTEGER | NULLABLE | User-defined sort order for drag-and-drop repositioning (NULL = use default date ordering) |

**Relationships**:
- Has many `Photo` entities (1:N relationship)
- Photos reference albums via `albumId` foreign key

**Business Rules**:
- Albums MUST have a title and date
- Albums MUST group photos by month (extracted from `date` attribute)
- Albums display in chronological order (most recent first) unless `customOrder` is specified
- When user re-orders albums via drag-and-drop, `customOrder` is updated but `date` remains unchanged (FR-009)
- Album month grouping is derived: `format(date, 'MMMM YYYY')` (e.g., "November 2025")

**Storage Location**: `albums` table in SQLite database

**SQL Schema**:
```sql
CREATE TABLE albums (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  date TEXT NOT NULL,
  coverPhotoUrl TEXT,
  customOrder INTEGER
);
```

**Example Data**:
```json
{
  "id": 1,
  "title": "Summer Vacation 2025",
  "date": "2025-07-15",
  "coverPhotoUrl": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
  "customOrder": null
}
```

---

### Photo

Represents an individual photo within an album.

**Purpose**: Store photo metadata and link photos to their parent albums.

**Attributes**:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY, AUTO INCREMENT | Unique identifier for the photo |
| `albumId` | INTEGER | NOT NULL, FOREIGN KEY | References the parent album's `id` |
| `url` | TEXT | NOT NULL | URL to the photo resource (can be external URL or data URI) |
| `title` | TEXT | NULLABLE | Optional display name or description for the photo |

**Relationships**:
- Belongs to one `Album` (N:1 relationship)
- Cannot exist without a parent album (enforced via foreign key)

**Business Rules**:
- Photos MUST belong to exactly one album
- Photos MUST have a valid URL
- Photos display in a tile/grid layout within album detail view (FR-002, FR-007)
- Photos are never nested in other albums (flat hierarchy)

**Storage Location**: `photos` table in SQLite database

**SQL Schema**:
```sql
CREATE TABLE photos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  albumId INTEGER NOT NULL,
  url TEXT NOT NULL,
  title TEXT,
  FOREIGN KEY (albumId) REFERENCES albums(id)
);
```

**Example Data**:
```json
{
  "id": 1,
  "albumId": 1,
  "url": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
  "title": "Mountain View"
}
```

---

## Data Access Patterns

### Album Queries

**List all albums (ordered by date, most recent first)**:
```sql
SELECT * FROM albums 
ORDER BY COALESCE(customOrder, 999999), date DESC;
```
- Uses `customOrder` if set, otherwise falls back to date ordering
- `COALESCE(customOrder, 999999)` ensures NULL custom orders sort last

**Get album by ID**:
```sql
SELECT * FROM albums WHERE id = ?;
```

**Update album custom order**:
```sql
UPDATE albums SET customOrder = ? WHERE id = ?;
```

**Count albums**:
```sql
SELECT COUNT(*) as count FROM albums;
```

### Photo Queries

**List photos for an album**:
```sql
SELECT * FROM photos WHERE albumId = ? ORDER BY id ASC;
```

**Get photo by ID**:
```sql
SELECT * FROM photos WHERE id = ?;
```

**Count photos in an album**:
```sql
SELECT COUNT(*) as count FROM photos WHERE albumId = ?;
```

---

## Storage Implementation

### Technology

- **Engine**: sql.js (SQLite compiled to WebAssembly)
- **Persistence**: Browser localStorage
- **Location**: `localStorage.photoOrganizerDb`
- **Format**: Serialized Uint8Array (JSON stringified)

### Database Adapter

**File**: `d:\speckit-workshop\photo-organizer\src\services\db.js`

**Key Methods**:
- `init()`: Initialize database, create tables if needed
- `run(sql, params)`: Execute non-query commands (INSERT, UPDATE, DELETE)
- `query(sql, params)`: Execute SELECT queries, return result array
- `save()`: Persist database to localStorage
- `reset()`: Clear all data and reinitialize

### Data Seeding

**File**: `d:\speckit-workshop\photo-organizer\src\utils\sampleData.js`

**Purpose**: Provide representative test data for development and manual testing

**Sample Data Scale**:
- 8-12 albums across multiple months
- 4-12 photos per album
- Covers edge cases: empty albums, single photo, many photos

---

## Service Layer

### AlbumService

**File**: `d:\speckit-workshop\photo-organizer\src\services\albumService.js`

**Methods**:
- `listAlbums()`: Fetch all albums ordered by custom order or date
- `getAlbum(id)`: Fetch single album by ID
- `saveOrder(orderArray)`: Persist drag-and-drop reordering

### PhotoService

**File**: `d:\speckit-workshop\photo-organizer\src\services\photoService.js`

**Methods**:
- `listPhotos(albumId)`: Fetch all photos for an album
- `getPhoto(id)`: Fetch single photo by ID

---

## Model Layer

### Album Model

**File**: `d:\speckit-workshop\photo-organizer\src\models\album.js`

**Purpose**: Define Album data shape and validation

**Structure**:
```javascript
{
  id: number,
  title: string,
  date: string,        // ISO 8601 format
  coverPhotoUrl: string | null,
  customOrder: number | null
}
```

### Photo Model

**File**: `d:\speckit-workshop\photo-organizer\src\models\photo.js`

**Purpose**: Define Photo data shape and validation

**Structure**:
```javascript
{
  id: number,
  albumId: number,
  url: string,
  title: string | null
}
```

---

## Month Grouping Logic

Albums are grouped by month for display purposes (FR-008).

**Derivation**:
```javascript
import { format, parseISO } from 'date-fns';

function getAlbumMonth(album) {
  return format(parseISO(album.date), 'MMMM yyyy');
}
```

**Grouping Algorithm**:
1. Fetch albums ordered by custom order or date
2. Iterate through albums, extracting month from `date` attribute
3. Group consecutive albums with the same month
4. Render month headers between groups in UI

**Example**:
```
November 2025
  - Album A (2025-11-20)
  - Album B (2025-11-05)

October 2025
  - Album C (2025-10-15)
```

---

## Performance Considerations

### Scale Targets (from SC-002)

- **Albums**: Up to 100 albums
- **Photos**: Up to 500 photos per album (50,000 total photos)
- **Load Time**: Main page <2 seconds (SC-004)

### Optimization Strategies

1. **Lazy Loading**: Photos loaded only when album detail page is opened
2. **Query Optimization**: Use indexed queries on `albumId` foreign key
3. **Virtual Scrolling**: Consider for albums/photos if count exceeds thresholds (T029b)
4. **Thumbnail URLs**: Use lower resolution URLs for album covers and photo grids

---

## Data Migration & Versioning

**Current Version**: 1.0

**Future Considerations**:
- Album tagging/categorization
- Photo metadata (EXIF data, location)
- Shared albums (multi-user support)
- Cloud sync (conflicts with Client-Side Only principle)

---

## Constitution Compliance

- ✅ **Client-Side Only**: All data stored in browser localStorage, no server communication
- ✅ **Performance First**: Optimized queries, lazy loading strategy defined
- ✅ **Simplicity First**: Flat entity hierarchy, minimal relationships

---

**Absolute File Paths**:
- Database Adapter: `d:\speckit-workshop\photo-organizer\src\services\db.js`
- Album Service: `d:\speckit-workshop\photo-organizer\src\services\albumService.js`
- Photo Service: `d:\speckit-workshop\photo-organizer\src\services\photoService.js`
- Album Model: `d:\speckit-workshop\photo-organizer\src\models\album.js`
- Photo Model: `d:\speckit-workshop\photo-organizer\src\models\photo.js`
- Sample Data: `d:\speckit-workshop\photo-organizer\src\utils\sampleData.js`
