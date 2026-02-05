import { useState } from 'react';

const OperationLogger = ({ logs, onClearLogs }) => {
    const [expandedLogs, setExpandedLogs] = useState(new Set());

    const toggleExpand = (index) => {
        const newExpanded = new Set(expandedLogs);
        if (newExpanded.has(index)) {
            newExpanded.delete(index);
        } else {
            newExpanded.add(index);
        }
        setExpandedLogs(newExpanded);
    };

    const getLogColor = (type) => {
        switch (type) {
            case 'insert':
                return 'text-green-400';
            case 'delete':
                return 'text-red-400';
            case 'search':
                return 'text-blue-400';
            case 'traversal':
                return 'text-purple-400';
            case 'clear':
                return 'text-orange-400';
            case 'error':
                return 'text-red-500';
            default:
                return 'text-gray-300';
        }
    };

    const getLogIcon = (type) => {
        switch (type) {
            case 'insert':
                return '➕';
            case 'delete':
                return '➖';
            case 'search':
                return '🔍';
            case 'traversal':
                return '🔄';
            case 'clear':
                return '🗑️';
            case 'error':
                return '❌';
            default:
                return '📝';
        }
    };

    return (
        <div className="bg-gray-800 rounded-lg p-6 shadow-xl h-full flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-white">Operation Log</h2>
                {logs.length > 0 && (
                    <button
                        onClick={onClearLogs}
                        className="bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm font-medium py-1 px-3 rounded transition-colors duration-200"
                    >
                        Clear Logs
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto bg-gray-900 rounded-lg p-4 space-y-2 min-h-[200px] max-h-[600px]">
                {logs.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No operations yet</p>
                ) : (
                    logs.map((log, index) => {
                        const isExpanded = expandedLogs.has(index);
                        const hasSteps = log.steps && log.steps.length > 0;
                        // Reverse steps to show newest at the top within the accordion
                        const reversedSteps = hasSteps ? [...log.steps].reverse() : [];

                        return (
                            <div
                                key={`${log.timestamp}-${index}`}
                                className="flex flex-col bg-gray-800 rounded-lg overflow-hidden transition-all hover:bg-gray-750 border border-gray-700/50"
                            >
                                {/* Accordion Header */}
                                <div
                                    className={`flex items-start gap-3 p-3 cursor-pointer ${hasSteps ? 'group' : ''}`}
                                    onClick={() => hasSteps && toggleExpand(index)}
                                >
                                    <span className="text-xl flex-shrink-0">{getLogIcon(log.type)}</span>
                                    <div className="flex-1 min-w-0">
                                        <p className={`font-medium ${getLogColor(log.type)} flex justify-between items-center`}>
                                            {log.message}
                                            {hasSteps && (
                                                <span className={`text-xs ml-2 px-1.5 py-0.5 rounded bg-gray-700 text-gray-400 group-hover:text-gray-200 transition-colors ${isExpanded ? 'rotate-180' : ''}`}>
                                                    ▼
                                                </span>
                                            )}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">{log.timestamp}</p>
                                    </div>
                                </div>

                                {/* Accordion Content (Steps) */}
                                {isExpanded && hasSteps && (
                                    <div className="bg-gray-900/50 border-t border-gray-700/30 p-3 pl-12 space-y-2">
                                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Internal Steps (Newest First):</p>
                                        {reversedSteps.map((step, stepIndex) => (
                                            <div key={stepIndex} className="flex items-start gap-2 text-sm text-gray-400 border-l border-gray-700 pl-3 py-0.5">
                                                <span className="text-gray-600 select-none">↳</span>
                                                <p>{step}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default OperationLogger;
