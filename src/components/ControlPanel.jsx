import { useState } from 'react';

const ControlPanel = ({ onInsert, onDelete, onSearch, onTraversal, onClear, onRandom, onGenerateArray, onBalance, isAnimating }) => {
    const [inputValue, setInputValue] = useState('');
    const [arrayInput, setArrayInput] = useState('');

    const handleSubmit = (operation) => {
        const value = parseInt(inputValue);
        if (isNaN(value)) {
            alert('Please enter a valid number');
            return;
        }

        switch (operation) {
            case 'insert':
                onInsert(value);
                break;
            case 'delete':
                onDelete(value);
                break;
            case 'search':
                onSearch(value);
                break;
            default:
                break;
        }

        setInputValue('');
    };

    const handleKeyPress = (e, operation) => {
        if (e.key === 'Enter') {
            handleSubmit(operation);
        }
    };

    return (
        <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6">BST Operations</h2>

            {/* Input Section */}
            <div className="mb-6">
                <label className="block text-gray-300 mb-2 font-medium">Enter Value:</label>
                <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => handleKeyPress(e, 'insert')}
                    placeholder="Enter a number"
                    className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    disabled={isAnimating}
                />
            </div>

            {/* Basic Operations */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-300 mb-3">Basic Operations</h3>
                <div className="grid grid-cols-3 gap-3">
                    <button
                        onClick={() => handleSubmit('insert')}
                        disabled={isAnimating}
                        className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Insert
                    </button>
                    <button
                        onClick={() => handleSubmit('delete')}
                        disabled={isAnimating}
                        className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Delete
                    </button>
                    <button
                        onClick={() => handleSubmit('search')}
                        disabled={isAnimating}
                        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Search
                    </button>
                </div>
            </div>

            {/* Traversal Operations */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-300 mb-3">Traversal</h3>
                <div className="grid grid-cols-3 gap-3">
                    <button
                        onClick={() => onTraversal('inorder')}
                        disabled={isAnimating}
                        className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Inorder
                    </button>
                    <button
                        onClick={() => onTraversal('preorder')}
                        disabled={isAnimating}
                        className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Preorder
                    </button>
                    <button
                        onClick={() => onTraversal('postorder')}
                        disabled={isAnimating}
                        className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Postorder
                    </button>
                </div>
            </div>

            {/* Bulk Generation */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-300 mb-3">Bulk Generation</h3>
                <div className="space-y-3">
                    <input
                        type="text"
                        value={arrayInput}
                        onChange={(e) => setArrayInput(e.target.value)}
                        placeholder="e.g. [10, 20, 30]"
                        className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                        disabled={isAnimating}
                    />
                    <button
                        onClick={() => {
                            onGenerateArray(arrayInput);
                            setArrayInput('');
                        }}
                        disabled={isAnimating || !arrayInput.trim()}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Generate from Array
                    </button>
                </div>
            </div>

            {/* General Actions */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-300 mb-3">Actions</h3>
                <div className="grid grid-cols-2 gap-3 mb-3">
                    <button
                        onClick={onRandom}
                        disabled={isAnimating}
                        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Random Tree
                    </button>
                    <button
                        onClick={onBalance}
                        disabled={isAnimating}
                        className="bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Balance Tree
                    </button>
                </div>
                <button
                    onClick={onClear}
                    disabled={isAnimating}
                    className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                >
                    Clear Tree
                </button>
            </div>
        </div>
    );
};

export default ControlPanel;
