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

## 🎥 Demo Video

https://github.com/your-username/vs-code-file-explorer/assets/demo.mp4

_Watch the VS Code File Explorer in action - create, rename, and delete files and folders with an intuitive interface._

## 📹 Adding a Reference Video

To add a reference video to your README, you can use one of these methods:

### Method 1: GitHub Video Upload (Recommended)

1. Drag and drop a video file directly into your README.md file while editing
2. GitHub will automatically upload and embed the video
3. The video will be displayed inline in your README

### Method 2: Video Link

```markdown
## Demo Video

Watch the file explorer in action: [Demo Video](your-video-url)
```

### Method 3: Embedded Video (if hosted elsewhere)

```markdown
## Demo Video

<video width="100%" controls>
  <source src="your-video-url.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>
```

### Method 4: GIF Alternative

If you prefer a GIF, you can:

1. Record your screen using tools like ScreenToGif, LICEcap, or Kap
2. Convert to GIF format
3. Upload to GitHub and embed in your README

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by VS Code's file explorer interface
- Built with modern React patterns and TypeScript best practices
- Styled with Tailwind CSS for beautiful, responsive design
