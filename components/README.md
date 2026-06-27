# Premium WhatsApp Button Component

A highly customizable, production-ready, and responsive React component for displaying a premium floating WhatsApp chat button at the bottom-left corner of your site.

## Features

- **Responsive Sizing**: Matches requirements exactly (60px on desktop, 52px on mobile).
- **Smooth Premium Animations**:
  - Continuous vertical floating animation (up/down).
  - Hover scale transition with a small spring bounce effect.
  - Periodic expanding double-ripple pulse ring animations every 4 seconds.
- **Glassmorphic Glow Shadow**: Subtle premium shadow base for an organic layered appearance.
- **Dynamic Footer Avoidance**: Monitors page scrolling and dynamically floats above the footer elements to avoid overlapping.
- **Full Accessibility**: Focus states, keyboard navigation compatibility, and appropriate `aria-label`.

## Installation

Ensure you have the required dependencies in your React project:

```bash
npm install framer-motion
```

## Tailwind CSS Setup

Since this component is styled using Tailwind CSS, make sure you have it configured. The button uses standard Tailwind utility classes:
- Custom widths and heights (`w-[52px] h-[52px]` and `md:w-[60px] md:h-[60px]`)
- Background styling (`bg-[#25D366]`)
- Ring and focus colors (`focus:ring-[#25D366]/40`)

No additional custom Tailwind configurations are required!

## Usage

Import and place the component in your application layout (typically in `App.jsx` or your layout file):

```jsx
import React from 'react';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Your website pages & content */}
      <main className="p-8">
        <h1>Welcome to LexDomus</h1>
        <p>Your portal to premium legal education.</p>
      </main>

      {/* Footer Element */}
      <footer id="main-footer" className="bg-slate-950 p-16 mt-20">
        <p>© 2026 LexDomus. All rights reserved.</p>
      </footer>

      {/* Floating WhatsApp Button */}
      <WhatsAppButton
        phoneNumber="919876543210"
        prefilledMessage="Hi I want to know more about the Contract Drafting Course"
        footerSelector="#main-footer"
      />
    </div>
  );
}

export default App;
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `phoneNumber` | `string` | `'919876543210'` | The WhatsApp phone number (with country code, no `+` or spaces). |
| `prefilledMessage` | `string` | `'Hi I want to know more about the Contract Drafting Course'` | The URL-encoded message that auto-fills when the user clicks. |
| `footerSelector` | `string` | `'footer'` | CSS Selector for your footer element to activate overlap avoidance. |
