# Manual Test Script: User Story 1 - View Photo Albums

**Feature**: Photo Album Organizer  
**User Story**: US1 - View Photo Albums (Priority: P1)  
**Test Date**: 2025-11-17  
**Tester**: _____________

## Test Objective

Verify that albums are displayed grouped by month in chronological order (most recent first), with an empty state message when no albums exist.

## Prerequisites

- Application is running (`npm start`)
- Browser is open to `http://localhost:5173`
- Database is initialized

## Test Scenarios

### Scenario 1: Albums Displayed Grouped by Month

**Acceptance Criteria**: Albums should be grouped by month with visible month headers

**Steps**:
1. Open the application in a web browser
2. Wait for the page to load completely
3. Observe the album display

**Expected Results**:
- ✅ Albums are displayed on the main page
- ✅ Albums are grouped by month (e.g., "November 2025", "October 2025")
- ✅ Month headers are clearly visible above each group
- ✅ Each album shows:
  - Album title
  - Album date
  - Cover photo (or placeholder)
- ✅ Albums within each month group are displayed in a responsive grid layout

**Actual Results**:
- [ ] PASS
- [ ] FAIL - Reason: _______________________________________________

---

### Scenario 2: Chronological Ordering (Most Recent First)

**Acceptance Criteria**: Albums should be ordered with most recent months first

**Steps**:
1. Note the order of month headers
2. Verify months are in descending order (e.g., December before November)
3. Within each month, check album order

**Expected Results**:
- ✅ Month groups appear in reverse chronological order
- ✅ Most recent month is at the top of the page
- ✅ Oldest month is at the bottom
- ✅ The sequence makes logical sense (2025-11, 2025-10, 2025-09, etc.)

**Actual Results**:
- [ ] PASS
- [ ] FAIL - Reason: _______________________________________________

---

### Scenario 3: Empty State Message (FR-006)

**Acceptance Criteria**: When no albums exist, display a helpful empty state message

**Setup Steps**:
1. Open browser console (F12)
2. Run: `localStorage.clear(); location.reload();`
3. Open console again
4. Run: `window.db.reset(); location.reload();`

**Test Steps**:
1. Observe the page after database reset
2. Check for empty state messaging

**Expected Results**:
- ✅ Empty state UI is displayed
- ✅ Message indicates "No Albums Yet" or similar
- ✅ Helpful hint text is provided
- ✅ No error messages are shown
- ✅ Page remains functional (no crashes)
- ✅ Icon or illustration is displayed

**Actual Results**:
- [ ] PASS
- [ ] FAIL - Reason: _______________________________________________

---

### Scenario 4: Responsive Layout

**Acceptance Criteria**: Layout adapts to different screen sizes

**Steps**:
1. Test at desktop width (1920px)
   - Verify multiple albums per row
   
2. Test at tablet width (768px)
   - Open browser DevTools (F12)
   - Toggle device toolbar (Ctrl+Shift+M)
   - Select iPad
   - Verify layout adjusts
   
3. Test at mobile width (375px)
   - Select iPhone SE
   - Verify layout adjusts

**Expected Results**:
- ✅ Desktop (>1200px): Multiple albums per row (3-4)
- ✅ Tablet (768-1200px): 2-3 albums per row
- ✅ Mobile (<768px): 1-2 albums per row or single column
- ✅ Month headers remain visible and readable
- ✅ No horizontal scrolling required
- ✅ All content remains accessible

**Actual Results**:
- [ ] PASS
- [ ] FAIL - Reason: _______________________________________________

---

### Scenario 5: Album Tile Display

**Acceptance Criteria**: Each album tile shows correct information

**Steps**:
1. Examine individual album tiles
2. Verify all required information is present
3. Check visual presentation

**Expected Results**:
- ✅ Album title is displayed
- ✅ Album date is formatted correctly (e.g., "Nov 15, 2025")
- ✅ Calendar icon appears next to date
- ✅ Cover photo loads (or placeholder shows if no cover)
- ✅ Tile has hover effect (lifts up slightly)
- ✅ Tile is clickable/interactive

**Actual Results**:
- [ ] PASS
- [ ] FAIL - Reason: _______________________________________________

---

### Scenario 6: Performance (Initial Load)

**Acceptance Criteria**: Page loads within 2 seconds (SC-004)

**Steps**:
1. Open browser DevTools Network tab
2. Clear cache (Ctrl+Shift+Delete)
3. Refresh page (F5)
4. Observe load time in Network tab

**Expected Results**:
- ✅ Page loads in under 2 seconds
- ✅ Albums appear without noticeable delay
- ✅ Images load progressively (if applicable)
- ✅ No JavaScript errors in console

**Actual Results**:
- Load time: _______ seconds
- [ ] PASS (< 2 seconds)
- [ ] FAIL - Reason: _______________________________________________

---

### Scenario 7: Accessibility (Keyboard Navigation)

**Acceptance Criteria**: Albums can be navigated via keyboard

**Steps**:
1. Click in the browser address bar to clear focus
2. Press Tab key repeatedly
3. Observe focus indicators
4. Try navigating albums with arrow keys

**Expected Results**:
- ✅ Tab key moves focus to album tiles
- ✅ Visible focus outline appears on focused album
- ✅ Focus outline is clear and high-contrast
- ✅ Tab order is logical (left-to-right, top-to-bottom)
- ✅ All interactive elements are reachable via keyboard

**Actual Results**:
- [ ] PASS
- [ ] FAIL - Reason: _______________________________________________

---

## Test Summary

| Scenario | Result | Notes |
|----------|--------|-------|
| 1. Month Grouping | ⬜ PASS / ⬜ FAIL | |
| 2. Chronological Order | ⬜ PASS / ⬜ FAIL | |
| 3. Empty State | ⬜ PASS / ⬜ FAIL | |
| 4. Responsive Layout | ⬜ PASS / ⬜ FAIL | |
| 5. Album Tile Display | ⬜ PASS / ⬜ FAIL | |
| 6. Performance | ⬜ PASS / ⬜ FAIL | |
| 7. Accessibility | ⬜ PASS / ⬜ FAIL | |

**Overall Result**: ⬜ PASS / ⬜ FAIL

**Additional Notes**:
_______________________________________________________________________________
_______________________________________________________________________________
_______________________________________________________________________________

**Blocker Issues**:
- [ ] None
- [ ] Issue: _______________________________________________________________

**Tester Signature**: ____________________  **Date**: ____________________

---

## Cleanup

After testing, you can reseed the database:
```javascript
// In browser console:
await testDatabaseInit();
location.reload();
```
