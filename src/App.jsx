import TreeCanvas from './components/TreeCanvas';
import ControlPanel from './components/ControlPanel';
import OperationLogger from './components/OperationLogger';
import TreeStats from './components/TreeStats';
import { useLogger } from './hooks/useLogger';
import { useBST } from './hooks/useBST';

function App() {
  const { logs, addLog, clearLogs } = useLogger();
  const {
    treeNodes,
    highlightedNodes,
    searchPath,
    arrows,
    isAnimating,
    stats,
    handleInsert,
    handleDelete,
    handleSearch,
    handleTraversal,
    handleClear,
    handleRandomTree,
    handleGenerateFromArray,
    handleBalance
  } = useBST(addLog);

  const handleClearLogs = () => {
    clearLogs();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-2">
            Binary Search Tree Visualizer
          </h1>
          <p className="text-gray-400 text-lg">
            Visualize BST operations with interactive animations
          </p>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Tree Visualization - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <div className="h-[600px]">
              <TreeCanvas
                nodes={treeNodes}
                highlightedNodes={highlightedNodes}
                searchPath={searchPath}
                arrows={arrows}
              />
            </div>
          </div>

          {/* Control Panel and Stats column */}
          <div className="space-y-6">
            <ControlPanel
              onInsert={handleInsert}
              onDelete={handleDelete}
              onSearch={handleSearch}
              onTraversal={handleTraversal}
              onClear={handleClear}
              onRandom={handleRandomTree}
              onGenerateArray={handleGenerateFromArray}
              onBalance={handleBalance}
              isAnimating={isAnimating}
            />
          </div>
        </div>

        {/* Operation Logger */}
        <div>
          <OperationLogger logs={logs} onClearLogs={handleClearLogs} />
        </div>
        <div className="mt-6">
          <TreeStats stats={stats} />
        </div>
      </div>
    </div>
  );
}

export default App;
