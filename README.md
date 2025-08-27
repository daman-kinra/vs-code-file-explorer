# VS Code File Explorer

A modern, interactive file explorer component built with React and TypeScript that mimics the functionality of VS Code's file explorer. This project demonstrates advanced React concepts including state management, recursive rendering, and dynamic UI interactions.

## 🚀 Features

- **Tree Structure Navigation**: Hierarchical file and folder display with expand/collapse functionality
- **Dynamic File Operations**:
  - Create new files and folders
  - Rename existing items
  - Delete files and folders
  - Real-time updates
- **Interactive UI**:
  - Hover effects with action buttons
  - Smooth animations and transitions
  - Intuitive icons for different file types
- **TypeScript Support**: Fully typed with comprehensive type definitions
- **Responsive Design**: Built with Tailwind CSS for modern styling

## 🛠️ Tech Stack

- **Frontend**: React 19.1.1 with TypeScript
- **Styling**: Tailwind CSS 4.1.12
- **Icons**: React Icons (FontAwesome 6, Material Design)
- **Build Tool**: Vite 7.1.2
- **Package Manager**: npm
- **Linting**: ESLint with React plugins

## 📦 Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd vs-code-file-explorer
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/
│   └── FileExplorer/
│       └── FileExplorer.tsx    # Main file explorer component
├── types/
│   └── types.ts                # TypeScript type definitions
├── App.tsx                     # Main application component
└── main.tsx                    # Application entry point
```

## 🔧 Usage

### Basic Implementation

```tsx
import FileExplorer from "./components/FileExplorer/FileExplorer";
import { useState } from "react";

const App = () => {
  const [data, setData] = useState(initialData);

  return (
    <div>
      <FileExplorer data={data} setData={setData} />
    </div>
  );
};
```

### Data Structure

The file explorer expects data in the following format:

```typescript
type Node = {
  id: string;
  name?: string;
  type?: "file" | "folder";
  icon?: string | React.ReactNode;
  isExpanded?: boolean;
  isEmptyNode?: boolean;
  isRename?: boolean;
  children?: Array<Node>;
};
```

## 🎯 Key Features Explained

### File Operations

- **Create**: Click the `+` icon next to folders to create new items
- **Rename**: Click the edit icon to rename files/folders
- **Delete**: Click the delete icon to remove items
- **Expand/Collapse**: Click on folders or the arrow icon to expand/collapse

### State Management

The component uses React's `useState` hook to manage the file tree structure, with recursive functions for updating nested data.

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
