# Premium Wall Calendar Web Component

A beautiful, interactive wall calendar built with Next.js, React, Tailwind CSS, and Framer Motion. This component features a premium aesthetic inspired by physical printed calendars with smooth animations and intuitive date range selection.

## Features

- **Hero Image Section**: Stunning backdrop image at the top of the calendar with month/year overlay
- **Interactive Calendar Grid**: Click to select date ranges with visual feedback
- **Date Range Selection**: Start date, end date, and in-between highlighting with smooth animations
- **Integrated Notes Panel**: Add notes for selected date ranges
- **Month Navigation**: Easy navigation between months with Previous/Next buttons
- **Today Button**: Quick jump to current date
- **Responsive Design**: Optimized layouts for mobile, tablet, and desktop
- **Smooth Animations**: Framer Motion animations for page load, month transitions, and interactions
- **Premium Styling**: Vibrant blue color scheme with soft shadows and rounded corners

## Component Structure

```
components/calendar/
├── WallCalendar.tsx           # Root component managing all state
├── CalendarHero.tsx           # Hero image section with month/year
├── CalendarHeader.tsx         # Month label and navigation controls
├── CalendarGrid.tsx           # Calendar grid layout with weeks
├── DayCell.tsx               # Individual day cell with selection logic
├── NotesPanel.tsx            # Notes section for selected ranges
└── DateRangeContext.tsx      # Context for date range state management

lib/
└── calendar-utils.ts         # Utility functions for date calculations
```

## Usage

### Basic Usage

```tsx
import { WallCalendar } from '@/components/calendar/WallCalendar';

export default function Home() {
  return <WallCalendar heroImageUrl="/path/to/image.jpg" />;
}
```

### With Custom Initial Date

```tsx
<WallCalendar 
  heroImageUrl="/custom-hero.jpg"
  initialDate={new Date(2024, 0, 1)} // January 1, 2024
/>
```

## Key Components

### WallCalendar
The main component that orchestrates all sub-components and manages the current month state. It provides:
- Month navigation (previous, next, today)
- Responsive grid layout with hero, calendar, and notes sections
- DateRangeProvider context wrapping

### DayCell
Individual day cell that handles:
- Click events to start/end date range selection
- Hover animations and feedback
- Visual states (selected, in-range, today, disabled)
- Touch-friendly sizing

### DateRangeContext
Custom React context for managing:
- Start and end dates of the selected range
- Hovered date state
- Helper functions for range selection

### Calendar Utilities
Helper functions including:
- `getCalendarDays()`: Get all days to display for a month
- `groupDaysIntoWeeks()`: Organize days into week rows
- `isDateInRange()`: Check if a date is in a range
- `getMonthYearLabel()`: Format month/year for display
- `getWeekdayHeaders()`: Get day-of-week labels

## Styling & Customization

### Color Tokens
The calendar uses Tailwind CSS color tokens defined in `globals.css`:
- `--primary`: Vibrant blue (oklch(0.52 0.18 250))
- `--secondary`: Light sky blue (oklch(0.72 0.12 245))
- `--accent`: Medium blue (oklch(0.58 0.2 235))
- `--muted`: Light gray backgrounds
- `--border`: Subtle borders

### Responsive Breakpoints
- **Mobile** (<640px): Fully stacked layout, touch-optimized
- **Tablet** (640px-1024px): Adaptive two-column layout
- **Desktop** (>1024px): Three-column layout with side notes panel

### Animation Configuration
All animations use Framer Motion with:
- Page load: Fade-in effect with staggered children
- Month transitions: Slide animation for month label
- Day cells: Hover elevation and tap feedback
- Micro-interactions: Smooth state transitions

## Date Selection Logic

The calendar implements an intuitive date range selection:
1. **Click first date**: Sets start date
2. **Click second date**: Sets end date (auto-swaps if before start date)
3. **Click again**: Clears selection and starts new range

Selected dates are highlighted with:
- **Start/End dates**: Bold primary color circle
- **In-between dates**: Light accent background bar
- **Today indicator**: Ring around the current day

## Dependencies

- **Next.js 16.2.0**: React framework
- **React 19.2.4**: UI library
- **Tailwind CSS 4.2.0**: Styling
- **Framer Motion 11.0.3**: Animations
- **date-fns 4.1.0**: Date calculations
- **lucide-react**: Icons (ChevronLeft, ChevronRight)

## File Structure

```
app/
├── page.tsx              # Main entry point
├── layout.tsx            # Root layout with metadata
└── globals.css           # Global styles and color tokens

components/
├── calendar/             # All calendar-related components
├── ui/                   # shadcn/ui components

lib/
└── calendar-utils.ts     # Calendar utility functions

public/
└── hero-image.jpg        # Default hero image
```

## Customization Examples

### Change Hero Image
```tsx
<WallCalendar heroImageUrl="/your-custom-image.jpg" />
```

### Modify Color Scheme
Edit the color tokens in `app/globals.css`:
```css
:root {
  --primary: oklch(0.52 0.18 250); /* Change primary blue */
  --secondary: oklch(0.72 0.12 245); /* Change secondary blue */
}
```

### Add Holiday Highlights
Extend `lib/calendar-utils.ts` with a holiday checker function and update `DayCell.tsx` to show holiday indicators.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Image optimization with Next.js Image component
- Lazy animation triggers with Framer Motion
- Memoized date calculations
- Efficient re-renders using React Context

## Accessibility

- Semantic HTML with proper heading hierarchy
- ARIA labels for navigation buttons
- Keyboard-friendly interface
- High contrast for selected dates
- Focus states for interactive elements
- Screen reader support for selection feedback

## Future Enhancements

- Holiday markers (configurable)
- Dark mode toggle
- Event markers on specific dates
- Multi-month view
- Week number display
- Drag-to-select date ranges
- Time zone support

## License

Created with SOURAV KUMAR
