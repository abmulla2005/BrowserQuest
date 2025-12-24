## Summary
This pull request improves the reliability of JavaScript event listeners attached to dynamically loaded DOM elements. The changes ensure that event handlers are consistently triggered without requiring a page refresh.

## Problem
In some cases, event listeners added using `addEventListener` were not triggered reliably when elements were injected dynamically into the DOM. This could result in missed user interactions.

## Solution
- Ensured event listeners are attached after DOM updates
- Improved handling of dynamically injected elements
- Added clear comments for better maintainability and understanding

## Testing
- Verified behavior on dynamically loaded elements
- Confirmed that click events trigger consistently without page reload

## Related Bug
Bugzilla: (add your Bug ID here, e.g. `Bug 2007237`)

## Notes
This contribution is part of my learning and academic open-source contribution work.
Feedback and suggestions are welcome.
