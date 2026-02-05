import { useState, useRef, useCallback } from 'react';
import { BST } from '../utils/bst';

export const useBST = (addLog) => {
    const bstRef = useRef(new BST());
    const [treeNodes, setTreeNodes] = useState([]);
    const [highlightedNodes, setHighlightedNodes] = useState([]);
    const [searchPath, setSearchPath] = useState([]);
    const [arrows, setArrows] = useState([]);
    const [isAnimating, setIsAnimating] = useState(false);
    const [stats, setStats] = useState(null);

    const updateTree = useCallback(() => {
        const positions = bstRef.current.calculatePositions();
        setTreeNodes(positions);
        setStats(bstRef.current.getStats());
    }, []);

    const handleClear = useCallback(() => {
        bstRef.current.clear();
        setTreeNodes([]);
        setHighlightedNodes([]);
        setSearchPath([]);
        setArrows([]);
        setStats(null);
        addLog('clear', 'Tree cleared');
    }, [addLog]);

    const handleInsert = useCallback((value) => {
        const result = bstRef.current.insert(value);
        addLog(result.success ? 'insert' : 'error', result.message, result.steps);

        if (result.success) {
            updateTree();
            setHighlightedNodes([value]);
            setTimeout(() => setHighlightedNodes([]), 1000);
        }
    }, [addLog, updateTree]);

    const handleDelete = useCallback((value) => {
        const result = bstRef.current.delete(value);
        addLog(result.success ? 'delete' : 'error', result.message, result.steps);

        if (result.success) {
            updateTree();
        }
    }, [addLog, updateTree]);

    const handleSearch = useCallback(async (value) => {
        const result = bstRef.current.search(value);
        addLog('search', result.message, result.steps);

        if (result.path.length === 0) return;

        setIsAnimating(true);
        setSearchPath([]);
        setHighlightedNodes([]);
        setArrows([]);

        for (let i = 0; i < result.path.length; i++) {
            setSearchPath(result.path.slice(0, i + 1));
            if (i < result.path.length - 1) {
                setArrows([{ from: result.path[i], to: result.path[i + 1] }]);
            }
            await new Promise(resolve => setTimeout(resolve, 600));
        }

        if (result.found) {
            setHighlightedNodes([value]);
            setArrows([]);
        }

        setTimeout(() => {
            setSearchPath([]);
            setHighlightedNodes([]);
            setArrows([]);
            setIsAnimating(false);
        }, 1500);
    }, [addLog]);

    const animateTraversal = useCallback(async (traversalArray, traversalType, steps = []) => {
        setIsAnimating(true);
        setHighlightedNodes([]);
        setArrows([]);

        addLog('traversal', `${traversalType} traversal: ${traversalArray.join(' → ')}`, steps);

        for (let i = 0; i < traversalArray.length; i++) {
            setHighlightedNodes([traversalArray[i]]);
            if (i < traversalArray.length - 1) {
                setArrows([{ from: traversalArray[i], to: traversalArray[i + 1] }]);
            }
            await new Promise(resolve => setTimeout(resolve, 800));
        }

        setTimeout(() => {
            setHighlightedNodes([]);
            setArrows([]);
            setIsAnimating(false);
        }, 1000);
    }, [addLog]);

    const handleTraversal = useCallback((type) => {
        if (bstRef.current.isEmpty()) {
            addLog('error', 'Tree is empty. Cannot perform traversal.', [`Attempted ${type} on empty tree`]);
            return;
        }

        let traversalData;
        let traversalName = '';

        switch (type) {
            case 'inorder':
                traversalData = bstRef.current.inorder();
                traversalName = 'Inorder';
                break;
            case 'preorder':
                traversalData = bstRef.current.preorder();
                traversalName = 'Preorder';
                break;
            case 'postorder':
                traversalData = bstRef.current.postorder();
                traversalName = 'Postorder';
                break;
            default:
                return;
        }

        animateTraversal(traversalData.result, traversalName, traversalData.steps);
    }, [addLog, animateTraversal]);

    const handleRandomTree = useCallback(() => {
        handleClear();
        const numbers = new Set();
        while (numbers.size < 7) {
            numbers.add(Math.floor(Math.random() * 100) + 1);
        }

        const shuffled = Array.from(numbers);
        const steps = [`Generating random tree with values: ${shuffled.join(', ')}`];

        shuffled.forEach(val => {
            const result = bstRef.current.insert(val);
            steps.push(`--- Inserting ${val} ---`);
            if (result.steps) {
                steps.push(...result.steps);
            }
        });

        addLog('insert', 'Generated random tree with 7 nodes', steps);
        updateTree();
    }, [addLog, handleClear, updateTree]);

    const handleGenerateFromArray = useCallback((inputString) => {
        try {
            const cleanInput = inputString.replace(/[\[\]]/g, '');
            const values = cleanInput.split(',')
                .map(v => parseInt(v.trim()))
                .filter(v => !isNaN(v));

            if (values.length === 0) {
                addLog('error', 'Invalid array format. Use [10, 20, 30]');
                return;
            }

            handleClear();
            const steps = [`Building tree from array: [${values.join(', ')}]`];

            values.forEach(val => {
                const result = bstRef.current.insert(val);
                steps.push(`--- Inserting ${val} ---`);
                if (result.steps) {
                    steps.push(...result.steps);
                }
            });

            addLog('insert', `Generated tree from array of ${values.length} nodes`, steps);
            updateTree();
        } catch (error) {
            addLog('error', 'Error parsing array input');
        }
    }, [addLog, handleClear, updateTree]);

    const handleBalance = useCallback(() => {
        const result = bstRef.current.balance();
        addLog('traversal', result.message, result.steps);
        if (result.success) {
            updateTree();
        }
    }, [addLog, updateTree]);

    return {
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
    };
};
