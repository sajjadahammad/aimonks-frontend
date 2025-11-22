# Nested Tags Tree - Frontend

A Next.js frontend application for managing nested tag hierarchies, built with shadcn/ui components.

## Features

- ✅ View all trees from the backend
- ✅ Create new trees with root nodes
- ✅ Recursive tree structure rendering
- ✅ Collapsible/expandable nodes
- ✅ Inline editing of tag names and data
- ✅ Add child nodes dynamically
- ✅ Export trees as JSON
- ✅ Real-time updates to backend

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui components
- Lucide icons

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Make sure the backend is running at `http://localhost:8000`

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
frontend/
├── app/
│   ├── page.tsx              # Main page component
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── tree-node.tsx         # Recursive tree node component
│   ├── create-tree-dialog.tsx # Dialog for creating new trees
│   └── ui/                   # shadcn/ui components
│       ├── button.tsx
│       ├── dialog.tsx
│       └── input.tsx
├── lib/
│   ├── api.ts                # API client functions
│   └── utils.ts              # Utility functions
└── types/
    └── tree.ts               # TypeScript type definitions
```

## Usage

### Creating a Tree
1. Click "New Tree" button
2. Enter tree name and root tag details
3. Click "Create"

### Editing Tags
- Click on tag name to edit it
- Click on data value to edit it
- Press Enter to save, Escape to cancel

### Adding Children
- Click "Add Child" button on any node
- This converts a leaf node (with data) to a parent node (with children)

### Expanding/Collapsing
- Click the chevron icon to toggle node visibility

### Exporting
- Click "Export JSON" to download the tree structure

## API Integration

The frontend connects to the FastAPI backend at `http://localhost:8000`:

- `GET /trees` - Fetch all trees
- `POST /trees` - Create a new tree
- `PUT /trees/{id}` - Update an existing tree

## Components

### TreeNode
Recursive component that renders each node with:
- Expand/collapse toggle
- Editable name and data fields
- Add child button
- Nested children rendering

### CreateTreeDialog
Modal dialog for creating new trees with form validation.

## Styling

Uses Tailwind CSS with shadcn/ui's neutral color scheme for a clean, modern interface.
