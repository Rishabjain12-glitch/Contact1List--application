# Contact List Application

modern, responsive contact management application built with React and Vite.

## Live Demo

**[View Live Application](https://stackblitz.com/edit/vitejs-vite-jl1okwqj?file=index.html,src%2FApp.jsx,README.md&terminal=dev)** 

##  Features

- **View Contacts** - Browse all contacts in a clean card-based layout
-  **Real-time Search** - Search by name, email, or location instantly
-  **Add Contacts** - Create new contacts with full validation
-  **Edit Contacts** - Update contact information inline
-  **Delete Contacts** - Remove contacts with confirmation dialog
-  **Fully Responsive** - Works seamlessly on all devices

##  Tech Stack

- **React 18** - Modern UI library with Hooks
- **Vite** - Next-generation frontend tooling
- **Lucide React** - Beautiful icon library
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript (ES6+)** - Modern JavaScript

##  Installation & Local Development

### Prerequisites
- Node.js (v16 )
- npm 

### Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/contact-list-app.git
cd contact-list-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open browser**
Navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
```


### Preview Production Build
```bash
npm run preview
```

##  Project Structure
```
contact-list-app/
├── public/              # Static assets
├── src/
│   ├── App.jsx         # Main application component
│   ├── main.jsx        # Application entry point
│   ├── index.css       # Global styles
│   └── App.css         # Component styles
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
└── package.json        # Dependencies
```

##  Design Decisions

### User Experience
- **Hover Interactions**: Edit/delete buttons appear on hover
- **Loading States**: Skeleton screens during data load
- **Empty States**: Context-aware guidance messages
- **Confirmation Dialogs**: Prevent accidental deletions
- **Responsive Grid**: Adapts from 1-2 columns

### Technical Implementation
- **React Hooks**: useState, useEffect, useMemo for state management
- **Component Architecture**: Separated ContactCard and AddContactModal
- **Form Validation**: Real-time validation with error feedback
- **Search Optimization**: useMemo prevents unnecessary re-renders
- **Avatar System**: Auto-generates color-coded initials

### Performance
- **Vite HMR**: Lightning-fast hot module replacement
- **Code Splitting**: Automatic optimization
- **Optimistic Updates**: Immediate UI feedback
- **Memoized Search**: Efficient filtering

##  Features

1. **Smart Avatar Generation**
   - Extracts first and last name initials
   - Random colors from predefined palette
   - Fallback for single-word names

2. **Flexible Search**
   - Case-insensitive matching
   - Multi-field search (name, email, location)
   - Live result counter

3. **Form Validation**
   - Required field validation
   - Email format checking
   - Real-time error display




---

**Built  using React + Vite**