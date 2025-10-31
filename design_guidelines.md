# Design Guidelines: Speedoc Vaccination Form Assistant

## Design Approach: Speedoc Medical Brand

**Selected Approach:** Professional healthcare design system matching Speedoc's brand identity - clean, trustworthy, and approachable medical aesthetic

**Rationale:** This is a utility application for Speedoc medical professionals requiring speed, clarity, and reliability. The design mirrors Speedoc's website aesthetic with their signature teal branding, light backgrounds, and professional healthcare feel.

**Key Principles:**
- Clinical clarity: Clear hierarchy and scannable information
- Speed-first: Minimize clicks and cognitive overhead
- Professional trust: Medical-grade precision and consistency matching Speedoc brand
- Workflow optimization: Single-page application with persistent context
- Brand alignment: Speedoc teal accent color and clean, light design language

---

## Color Palette

**Primary Brand Color (Speedoc Teal):**
- Primary: HSL(185, 60%, 55%) - #4DB8C4 - Used for primary actions, accents, active states
- Primary Hover: HSL(185, 60%, 48%) - Darker teal for hover states

**Neutral Backgrounds:**
- Background: Pure white #FFFFFF
- Card Background: Very light gray HSL(220, 9%, 98%)
- Sidebar Background: Soft gray HSL(220, 12%, 97%)

**Text Colors:**
- Primary Text: Dark gray HSL(220, 13%, 18%) - Main content
- Secondary Text: Medium gray HSL(220, 9%, 46%) - Supporting text
- Tertiary Text: Light gray HSL(220, 9%, 62%) - Least important

**Borders & Dividers:**
- Light borders: HSL(220, 13%, 91%)
- Card borders: HSL(220, 9%, 93%)
- Subtle dividers: HSL(220, 9%, 95%)

**Semantic Colors:**
- Success: HSL(142, 71%, 45%) - Confirmation states
- Destructive: HSL(0, 84%, 60%) - Warnings/delete actions

---

## Core Design Elements

### A. Typography

**Font Family:** Inter (via Google Fonts CDN)
- Primary: Inter for all text (excellent readability, professional)

**Type Scale:**
- Page Title: text-2xl font-semibold (Vaccination Form Assistant)
- Section Headers: text-lg font-semibold (Milestone Selection, Generated Output, Settings)
- Milestone Buttons: text-base font-medium
- Form Labels: text-sm font-medium
- Body Text/Generated Output: text-sm font-normal
- Helper Text: text-xs
- Button Text: text-sm font-medium

**Line Heights:**
- Headers: leading-tight
- Body/Output: leading-relaxed (improved medical text readability)
- Forms: leading-normal

---

### B. Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8
- Micro spacing (between related elements): space-y-2, gap-2
- Component padding: p-4 to p-6
- Section spacing: space-y-6, gap-6
- Major sections: space-y-8, gap-8
- Page margins: p-6 to p-8

**Grid Structure:**
- Single column layout on mobile (max-w-full)
- Two-column layout on desktop: Sidebar (w-80 fixed) + Main content area (flex-1)
- Content max-width: max-w-4xl for generated output readability

**Container Strategy:**
- Full viewport height application (h-screen)
- Sidebar: Fixed width, full height, scrollable
- Main area: Flexible width, scrollable content
- Settings panel: Slide-over drawer (w-96) from right

---

### C. Component Library

### Navigation & Structure

**Sidebar (Left Panel - Desktop):**
- Fixed width (w-80), full height
- Contains: App branding, milestone selection buttons, settings trigger
- Sticky header with app name and icon placeholder
- Vertical stack of milestone buttons with consistent spacing (space-y-2)
- Settings button at bottom with clear visual separation (mt-auto)

**Mobile Navigation:**
- Collapsible hamburger menu
- Full-screen overlay when opened
- Same milestone selection as sidebar

### Core Components

**Milestone Selection Buttons:**
- Full width blocks (w-full)
- Generous padding (py-3 px-4)
- Clear active/selected state distinction
- Display: Milestone name (e.g., "2 Month Visit") with vaccine count subtitle
- Stacked vertically with minimal gap (space-y-2)

**Generated Output Display:**
- Large textarea-style display (min-h-96)
- Monospace font (font-mono) for precise formatting preservation
- Border treatment for clear content boundary
- Positioned prominently in main content area
- Copy button positioned top-right of output area

**Settings Panel (Slide-over):**
- Opens from right side (w-96)
- Contains editable vaccine templates
- Organized by milestone sections
- Each vaccine has: Name field, Dosage field, Lot number field, Expiry date field
- Save/Cancel buttons at bottom (sticky footer)
- Close button (X) at top-right

### Form Elements

**Input Fields:**
- Text inputs: Full width within container, py-2 px-3, border treatment
- Labels: Above inputs, font-medium, text-sm
- Field groups: Consistent spacing (space-y-4)
- Validation states: Clear visual feedback for required/error states

**Buttons:**
- Primary action (Generate/Copy): py-2 px-4, font-medium
- Secondary action (Edit/Cancel): py-2 px-4, font-medium
- Icon + text combinations where appropriate
- Hover states with subtle transitions

**Textarea (Additional Notes):**
- Expandable height (min-h-24)
- Full width
- Positioned below milestone selection or in dedicated section

### Data Display

**Vaccine Information Cards (in Settings):**
- White/neutral background panels
- Each vaccine in collapsible/expandable card
- Grid layout for fields within card (2 columns on wider screens)
- Clear field labels and input areas
- Consistent padding (p-4)

**Output Preview:**
- Matches Avixo format exactly
- Clear visual hierarchy for:
  - Chief Complaint section
  - Assessment section  
  - Plan section with vaccine details
  - Signature block
- Preserves formatting with proper line breaks and spacing

---

### D. Interaction Patterns

**Primary Workflow:**
1. Select milestone from sidebar → Content updates
2. Review/edit additional notes if needed
3. Click "Generate" → Output appears
4. Click "Copy to Clipboard" → Confirmation feedback
5. Paste into Avixo

**Settings Workflow:**
1. Click Settings icon/button
2. Slide-over panel opens from right
3. Select milestone to edit templates
4. Edit vaccine lot numbers/details
5. Save → Panel closes, changes persist

**Micro-interactions:**
- Button state changes: Immediate visual feedback
- Copy success: Toast notification or temporary checkmark
- Settings save: Brief success confirmation
- Active milestone: Clear visual distinction

**No Animations:** Minimal to no animation except:
- Slide-over panel: Smooth slide-in/out (200ms)
- Toast notifications: Fade in/out (150ms)

---

### E. Responsive Behavior

**Desktop (lg and above):**
- Two-column layout: Fixed sidebar + flexible content area
- Settings panel as slide-over overlay

**Tablet (md):**
- Collapsible sidebar that can be toggled
- Content area takes full width when sidebar hidden

**Mobile (base to md):**
- Single column stack
- Hamburger menu for milestone selection
- Full-width components
- Settings as full-screen overlay

---

## Images

**No images required** for this application. This is a pure utility tool focused on text generation and data entry. All visual elements are UI components, icons from Heroicons, and formatted text displays.

---

## Accessibility Standards

- All interactive elements keyboard navigable
- Clear focus states with visible outlines
- Sufficient color contrast for medical text readability (WCAG AA minimum)
- Semantic HTML structure
- ARIA labels for icon-only buttons
- Form field associations with labels
- Screen reader announcements for dynamic content updates (generated output)