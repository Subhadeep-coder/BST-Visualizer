# 🌳 Binary Search Tree (BST) Visualizer

A robust, interactive, and high-performance Web application for visualizing Binary Search Tree operations and algorithms. Built with **React**, **Tailwind CSS**, and **SVG**, this tool provides a deep-dive into how BSTs work through smooth animations and detailed execution logs.

![BST Visualizer Header](https://via.placeholder.com/1200x400/111827/60A5FA?text=Binary+Search+Tree+Visualizer)

## 🚀 Key Features

### 🔹 Core Operations
- **Interactive Insertion**: Watch as nodes find their place in the tree with animated paths.
- **Smart Deletion**: Handles all cases (leaf, one child, two children) with visual reconfiguration.
- **Animated Search**: Follow the search path with directional arrows highlighting comparisons.

### 🔹 Advanced Algorithms
- **Auto-Balancing**: Rebalance any skewed tree with a single click using an efficient sorted-array reconstruction.
- **Bulk Array Generation**: Build custom trees by providing an insertion order array like `[50, 25, 75, 12]`.
- **Random Generation**: Instantly create a random, unique 7-node BST for quick testing.

### 🔹 Traversal Visualizations
- **Full Path Animations**: Support for **Inorder**, **Preorder**, and **Postorder** traversals.
- **Visual Directionality**: Dynamic SVG arrows follow the traversal sequence in real-time.

### 🔹 Deep Insights & Stats
- **Detailed Step Logging**: Expandable accordion logs reveal the internal logic, conditional checks, and recursive decisions.
- **Live Tree Statistics**: Real-time tracking of:
  - Node Count
  - Tree Height
  - Balance Status
  - Skew Status (Left/Right)
  - Min/Max Values

### 🔹 Premium UI/UX
- **SVG Canvas**: High-fidelity graphics with zero-overlap node positioning logic.
- **Pan & Zoom**: Standard scroll/drag controls for navigating large tree structures.
- **Dark Mode Aesthetic**: A modern, vibrant dark-themed interface designed for clarity.

---

## 🛠️ Technology Stack

- **Frontend**: [React](https://react.dev/) using modern Functional Components & Hooks.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for a sleek, responsive design.
- **Graphics**: [SVG](https://developer.mozilla.org/en-US/docs/Web/SVG) for precise, scalable tree rendering.
- **Build Tool**: [Vite](https://vitejs.dev/) for lightning-fast development.
- **State Management**: Custom React Hooks (`useBST`, `useLogger`) for decoupled logic.

---

## 📥 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/bst-visualizer.git
   cd bst-visualizer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:5173`

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── TreeCanvas.jsx       # SVG-based visualization engine
│   ├── ControlPanel.jsx     # User interface for operations
│   ├── OperationLogger.jsx  # Detailed step-by-step log
│   └── TreeStats.jsx        # Real-time tree metrics display
├── hooks/
│   ├── useBST.js           # Centralized BST state & animation logic
│   └── useLogger.js        # Independent logging state management
├── utils/
│   └── bst.js              # Pure JavaScript BST implementation with step tracking
├── App.jsx                  # Main application layout
└── index.css               # Global styles & Tailwind directives
```

---

## 🧠 Architectural Highlights

- **Linear Layout Algorithm**: Guarantees zero node overlap by calculating positions based on an in-order traversal rank.
- **Decoupled Logic**: Operations are handled in custom hooks to keep components focused solely on rendering.
- **Promise-Based Animations**: Uses sequential asynchronous control for smooth, frame-perfect animations.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
