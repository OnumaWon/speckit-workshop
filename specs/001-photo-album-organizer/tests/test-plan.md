# Test Plan: Photo Album Organizer

**Feature**: Photo Album Organizer  
**Branch**: `001-photo-album-organizer`  
**Created**: 2025-11-17  
**Last Updated**: 2025-11-17

## Overview

This document outlines the testing strategy for the Photo Album Organizer application, including unit tests, integration tests, performance tests, and manual testing procedures.

## Testing Framework

**Framework**: Vitest 0.34.0  
**Test Environment**: jsdom (browser simulation)  
**Coverage Tool**: @vitest/coverage-v8  
**Target Coverage**: 80% for critical paths (services, data access)

## Test Categories

### 1. Unit Tests

**Purpose**: Verify individual functions and components in isolation

**Scope**:
- Data models (album.js, photo.js)
- Service methods (albumService.js, photoService.js)
- Utility functions
- React components (props, rendering, state)

**Location**: `tests/unit/`

**Example Tests**:
- `albumService.test.js`: Test `listAlbums()`, `getAlbum()`, `saveOrder()`
- `photoService.test.js`: Test `listPhotos()`, `getPhoto()`
- `Album.test.jsx`: Test album tile rendering with various props
- `AlbumGrid.test.jsx`: Test month grouping logic

**Running**:
```bash
npm test
```

### 2. Integration Tests

**Purpose**: Verify interactions between components and services

**Scope**:
- Database initialization and persistence
- Service-to-database interactions
- Component-to-service data flow
- Drag-and-drop order persistence

**Location**: `tests/integration/`

**Example Tests**:
- `db-init.test.js`: Verify database schema creation and sample data seeding (✅ EXISTS)
- `reorder.test.js`: Verify drag-and-drop order persists across reloads
- `navigation.test.js`: Verify routing between pages

**Running**:
```bash
npm test tests/integration
```

### 3. Performance Tests

**Purpose**: Verify application meets performance success criteria

**Scope**:
- **SC-002**: Handle 100 albums × 500 photos without degradation
- **SC-004**: Page load time < 2 seconds

**Location**: `tests/integration/performance.test.js`

**Test Scenarios**:
1. **Large Dataset Load**: Create 100 albums with 500 photos each, measure:
   - Initial render time
   - Memory usage
   - Scroll performance (60fps target)
   
2. **Page Load Performance**: Measure time from navigation to interactive state:
   - First Contentful Paint (FCP)
   - Time to Interactive (TTI)
   - Total Blocking Time (TBT)

**Thresholds**:
- Page load: < 2000ms (SC-004)
- Scroll FPS: ≥ 60fps
- Memory: < 500MB for large dataset

**Running**:
```bash
npm test tests/integration/performance.test.js
```

### 4. Manual Testing

**Purpose**: Verify user experience, accessibility, and edge cases

**Scope**:
- User Story 1: View Photo Albums (`tests/US1_manual.md`) ✅ EXISTS
- User Story 2: View Photos within Album (`tests/US2_manual.md`)
- User Story 3: Re-organize Albums (`tests/US3_manual.md`)

**Manual Test Coverage**:
- Visual layout and responsiveness (mobile, tablet, desktop)
- Keyboard navigation (Tab, Enter, Arrow keys)
- Screen reader compatibility (ARIA labels, roles)
- Drag-and-drop visual feedback
- Empty state handling
- Error scenarios (missing images, database failures)

**Running**: Follow step-by-step instructions in each `US*_manual.md` file

## Test Execution Strategy

### Development Workflow

1. **TDD Approach**: Write tests before implementation when possible
2. **Run tests on save**: Use `npm test` in watch mode during development
3. **Pre-commit**: Run full test suite before committing code
4. **CI/CD**: Automate test execution on pull requests (future enhancement)

### Test Priorities

**P0 (Critical)**:
- Database initialization and persistence
- Album/photo CRUD operations
- Month grouping logic (FR-008)
- Drag-and-drop order persistence (FR-009)

**P1 (High)**:
- Component rendering with various states
- Navigation between pages
- Empty state handling
- Performance under large datasets (SC-002, SC-004)

**P2 (Medium)**:
- Accessibility (keyboard navigation, ARIA)
- Error handling (missing images, corrupted data)
- Edge cases (empty albums, single photo, etc.)

## Test Data

### Sample Data Location
`src/utils/sampleData.js` (✅ EXISTS)

### Test Dataset Characteristics
- **Small**: 3 albums, 5-10 photos each (for UI testing)
- **Medium**: 20 albums, 50 photos each (for integration testing)
- **Large**: 100 albums, 500 photos each (for performance testing SC-002)

### Data Generation
```javascript
// Example: Generate large test dataset
function generateLargeDataset() {
  const albums = [];
  for (let i = 0; i < 100; i++) {
    const album = {
      id: i + 1,
      title: `Album ${i + 1}`,
      date: new Date(2025, i % 12, (i % 28) + 1).toISOString().split('T')[0],
      coverPhotoUrl: `https://picsum.photos/seed/${i}/400/300`,
      customOrder: null
    };
    albums.push(album);
    
    for (let j = 0; j < 500; j++) {
      // Generate 500 photos per album
    }
  }
  return albums;
}
```

## Coverage Targets

| Component | Target Coverage | Current Status |
|-----------|-----------------|----------------|
| Services | 90% | 🔄 Not measured |
| Models | 100% | 🔄 Not measured |
| Data Access | 90% | 🔄 Not measured |
| Components | 80% | 🔄 Not measured |
| Pages | 70% | 🔄 Not measured |
| Overall | 80% | 🔄 Not measured |

**Measuring Coverage**:
```bash
npm run test:coverage
```

Coverage report will be generated in `coverage/index.html`

## Known Testing Limitations

1. **sql.js in Tests**: SQLite WebAssembly may require mocking for performance
2. **Drag-and-Drop**: react-dnd testing requires specialized test utilities
3. **Image Loading**: External URLs may need mocking for consistent tests
4. **localStorage**: Mocked in test environment (see `tests/setup.js`)

## Accessibility Testing

### Automated Checks
- Consider adding `vitest-axe` for automated a11y testing
- Validate ARIA attributes in component tests

### Manual Checks (Required)
- Keyboard-only navigation
- Screen reader testing (NVDA, JAWS, VoiceOver)
- Color contrast verification
- Focus management during interactions

**Reference**: T028 task covers comprehensive accessibility review

## Future Enhancements

1. **E2E Testing**: Add Playwright/Cypress for full user flow testing
2. **Visual Regression**: Add screenshot comparison tests
3. **CI/CD Integration**: Automate test execution on GitHub Actions
4. **Performance Monitoring**: Add real user monitoring (RUM) metrics
5. **Mutation Testing**: Use Stryker.js to verify test quality

## Test Maintenance

- **Review tests monthly**: Remove outdated tests, add missing coverage
- **Update fixtures**: Keep sample data representative of real usage
- **Refactor tests**: Keep tests DRY, readable, and maintainable
- **Document failures**: Log flaky tests and investigate root causes

---

## Quick Reference

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm test -- --watch
```

### Run Tests with UI
```bash
npm run test:ui
```

### Generate Coverage Report
```bash
npm run test:coverage
```

### Run Specific Test File
```bash
npm test tests/unit/albumService.test.js
```

### Run Tests Matching Pattern
```bash
npm test -- --grep "album service"
```

---

**Status**: Test infrastructure configured ✅  
**Next Steps**: 
1. Install Vitest dependencies (`npm install`)
2. Write unit tests for services (T027 continuation)
3. Create performance tests (T029c)
4. Run full test suite and measure coverage
