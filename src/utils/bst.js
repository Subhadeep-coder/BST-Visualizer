// Node class for BST
export class TreeNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

// Binary Search Tree class
export class BST {
    constructor() {
        this.root = null;
    }

    // Insert a value into the BST with detailed step tracking
    insert(value) {
        const steps = [];
        const newNode = new TreeNode(value);

        steps.push(`Starting insertion of ${value}`);

        if (this.root === null) {
            this.root = newNode;
            steps.push(`Tree is empty, inserting ${value} as root`);
            return {
                success: true,
                message: `Inserted ${value} as root`,
                steps: steps
            };
        }

        steps.push(`Starting from root node (${this.root.value})`);
        let current = this.root;

        while (true) {
            if (value === current.value) {
                steps.push(`Found duplicate: ${value} === ${current.value}`);
                return {
                    success: false,
                    message: `Value ${value} already exists`,
                    steps: steps
                };
            }

            if (value < current.value) {
                steps.push(`${value} < ${current.value}, moving to left child`);
                if (current.left === null) {
                    current.left = newNode;
                    steps.push(`Left child is null, inserting ${value} here`);
                    return {
                        success: true,
                        message: `Inserted ${value} to the left of ${current.value}`,
                        steps: steps
                    };
                }
                current = current.left;
                steps.push(`Now at node ${current.value}`);
            } else {
                steps.push(`${value} > ${current.value}, moving to right child`);
                if (current.right === null) {
                    current.right = newNode;
                    steps.push(`Right child is null, inserting ${value} here`);
                    return {
                        success: true,
                        message: `Inserted ${value} to the right of ${current.value}`,
                        steps: steps
                    };
                }
                current = current.right;
                steps.push(`Now at node ${current.value}`);
            }
        }
    }

    // Search for a value in the BST with detailed step tracking
    search(value) {
        const path = [];
        const steps = [];
        let current = this.root;

        steps.push(`Starting search for ${value}`);

        if (!current) {
            steps.push(`Tree is empty`);
            return {
                found: false,
                path,
                message: `Value ${value} not found (tree is empty)`,
                steps: steps
            };
        }

        steps.push(`Starting from root node (${current.value})`);

        while (current !== null) {
            path.push(current.value);
            steps.push(`Visiting node ${current.value}`);

            if (value === current.value) {
                steps.push(`Found! ${value} === ${current.value}`);
                return {
                    found: true,
                    path,
                    message: `Found ${value} in the tree`,
                    steps: steps
                };
            }

            if (value < current.value) {
                steps.push(`${value} < ${current.value}, moving to left child`);
                current = current.left;
                if (current) {
                    steps.push(`Now at node ${current.value}`);
                } else {
                    steps.push(`Left child is null, value not found`);
                }
            } else {
                steps.push(`${value} > ${current.value}, moving to right child`);
                current = current.right;
                if (current) {
                    steps.push(`Now at node ${current.value}`);
                } else {
                    steps.push(`Right child is null, value not found`);
                }
            }
        }

        return {
            found: false,
            path,
            message: `Value ${value} not found`,
            steps: steps
        };
    }

    // Find minimum value node in a subtree
    findMin(node) {
        while (node.left !== null) {
            node = node.left;
        }
        return node;
    }

    // Delete a value from the BST with detailed step tracking
    delete(value) {
        const steps = [];
        steps.push(`Starting deletion of ${value}`);
        const result = { success: false, message: '', steps: steps };
        this.root = this._deleteNode(this.root, value, result);
        return result;
    }

    _deleteNode(node, value, result) {
        if (node === null) {
            result.success = false;
            result.message = `Value ${value} not found`;
            result.steps.push(`Reached null node, value not found`);
            return null;
        }

        result.steps.push(`Visiting node ${node.value}`);

        if (value < node.value) {
            result.steps.push(`${value} < ${node.value}, searching left subtree`);
            node.left = this._deleteNode(node.left, value, result);
            return node;
        } else if (value > node.value) {
            result.steps.push(`${value} > ${node.value}, searching right subtree`);
            node.right = this._deleteNode(node.right, value, result);
            return node;
        } else {
            // Node found
            result.steps.push(`Found node to delete: ${value}`);

            // Case 1: Leaf node
            if (node.left === null && node.right === null) {
                result.steps.push(`Node is a leaf (no children)`);
                result.steps.push(`Removing node ${value}`);
                result.success = true;
                result.message = `Deleted leaf node ${value}`;
                return null;
            }

            // Case 2: One child
            if (node.left === null) {
                result.steps.push(`Node has only right child (${node.right.value})`);
                result.steps.push(`Replacing ${value} with its right child`);
                result.success = true;
                result.message = `Deleted ${value} (had right child)`;
                return node.right;
            }
            if (node.right === null) {
                result.steps.push(`Node has only left child (${node.left.value})`);
                result.steps.push(`Replacing ${value} with its left child`);
                result.success = true;
                result.message = `Deleted ${value} (had left child)`;
                return node.left;
            }

            // Case 3: Two children
            result.steps.push(`Node has two children`);
            result.steps.push(`Finding in-order successor (minimum in right subtree)`);
            const minRight = this.findMin(node.right);
            result.steps.push(`Found successor: ${minRight.value}`);
            result.steps.push(`Replacing ${value} with ${minRight.value}`);
            node.value = minRight.value;
            result.steps.push(`Deleting successor from right subtree`);
            node.right = this._deleteNode(node.right, minRight.value, { success: false, message: '', steps: [] });
            result.success = true;
            result.message = `Deleted ${value} (replaced with ${minRight.value})`;
            return node;
        }
    }

    // Inorder traversal (Left -> Root -> Right) with step tracking
    inorder() {
        const result = [];
        const steps = [];
        steps.push(`Starting inorder traversal (Left → Root → Right)`);
        this._inorderHelper(this.root, result, steps);
        return { result, steps };
    }

    _inorderHelper(node, result, steps) {
        if (node !== null) {
            if (node.left) {
                steps.push(`Traversing left subtree of ${node.value}`);
            }
            this._inorderHelper(node.left, result, steps);

            steps.push(`Visiting node ${node.value}`);
            result.push(node.value);

            if (node.right) {
                steps.push(`Traversing right subtree of ${node.value}`);
            }
            this._inorderHelper(node.right, result, steps);
        }
    }

    // Preorder traversal (Root -> Left -> Right) with step tracking
    preorder() {
        const result = [];
        const steps = [];
        steps.push(`Starting preorder traversal (Root → Left → Right)`);
        this._preorderHelper(this.root, result, steps);
        return { result, steps };
    }

    _preorderHelper(node, result, steps) {
        if (node !== null) {
            steps.push(`Visiting node ${node.value}`);
            result.push(node.value);

            if (node.left) {
                steps.push(`Traversing left subtree of ${node.value}`);
            }
            this._preorderHelper(node.left, result, steps);

            if (node.right) {
                steps.push(`Traversing right subtree of ${node.value}`);
            }
            this._preorderHelper(node.right, result, steps);
        }
    }

    // Postorder traversal (Left -> Right -> Root) with step tracking
    postorder() {
        const result = [];
        const steps = [];
        steps.push(`Starting postorder traversal (Left → Right → Root)`);
        this._postorderHelper(this.root, result, steps);
        return { result, steps };
    }

    _postorderHelper(node, result, steps) {
        if (node !== null) {
            if (node.left) {
                steps.push(`Traversing left subtree of ${node.value}`);
            }
            this._postorderHelper(node.left, result, steps);

            if (node.right) {
                steps.push(`Traversing right subtree of ${node.value}`);
            }
            this._postorderHelper(node.right, result, steps);

            steps.push(`Visiting node ${node.value}`);
            result.push(node.value);
        }
    }

    // Convert tree to array format for visualization
    toArray() {
        if (!this.root) return [];

        const nodes = [];
        const queue = [{ node: this.root, x: 0, y: 0, parent: null }];

        while (queue.length > 0) {
            const { node, x, y, parent } = queue.shift();

            nodes.push({
                value: node.value,
                x,
                y,
                hasLeft: node.left !== null,
                hasRight: node.right !== null,
                parent
            });

            if (node.left) {
                queue.push({ node: node.left, x: x - 1, y: y + 1, parent: node.value });
            }
            if (node.right) {
                queue.push({ node: node.right, x: x + 1, y: y + 1, parent: node.value });
            }
        }

        return nodes;
    }

    // Calculate tree positions using improved algorithm
    calculatePositions(width = 2400, height = 1600) {
        if (!this.root) return [];

        const positions = [];
        const nodeSpacing = 80; // Horizontal spacing between adjacent nodes
        const levelHeight = 100; // Vertical spacing between levels

        // Assign initial x positions using in-order traversal
        const inorderPositions = [];
        this._assignInorderPositions(this.root, inorderPositions);

        // Create position map
        const posMap = new Map();
        inorderPositions.forEach((node, index) => {
            posMap.set(node, index);
        });

        // Calculate final positions
        this._calculateNodePositions(
            this.root,
            posMap,
            nodeSpacing,
            levelHeight,
            positions,
            null,
            0
        );

        // Center the tree
        if (positions.length > 0) {
            const minX = Math.min(...positions.map(p => p.x));
            const maxX = Math.max(...positions.map(p => p.x));
            const treeWidth = maxX - minX;
            const offsetX = (width - treeWidth) / 2 - minX;
            const offsetY = 50;

            positions.forEach(pos => {
                pos.x += offsetX;
                pos.y += offsetY;
            });
        }

        return positions;
    }

    // Assign positions based on in-order traversal
    _assignInorderPositions(node, positions) {
        if (!node) return;

        this._assignInorderPositions(node.left, positions);
        positions.push(node);
        this._assignInorderPositions(node.right, positions);
    }

    // Calculate actual x,y coordinates
    _calculateNodePositions(node, posMap, hSpacing, vSpacing, positions, parent, depth) {
        if (!node) return;

        const x = posMap.get(node) * hSpacing;
        const y = depth * vSpacing;

        positions.push({
            value: node.value,
            x,
            y,
            parent
        });

        if (node.left) {
            this._calculateNodePositions(
                node.left,
                posMap,
                hSpacing,
                vSpacing,
                positions,
                node.value,
                depth + 1
            );
        }

        if (node.right) {
            this._calculateNodePositions(
                node.right,
                posMap,
                hSpacing,
                vSpacing,
                positions,
                node.value,
                depth + 1
            );
        }
    }

    // Clear the entire tree
    clear() {
        this.root = null;
    }

    // Statistics calculations
    getHeight(node = this.root) {
        if (!node) return 0;
        return 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
    }

    getNodeCount(node = this.root) {
        if (!node) return 0;
        return 1 + this.getNodeCount(node.left) + this.getNodeCount(node.right);
    }

    isBalanced(node = this.root) {
        if (!node) return true;

        const leftHeight = this.getHeight(node.left);
        const rightHeight = this.getHeight(node.right);

        if (Math.abs(leftHeight - rightHeight) > 1) return false;

        return this.isBalanced(node.left) && this.isBalanced(node.right);
    }

    getSkewType() {
        if (!this.root || (!this.root.left && !this.root.right)) return 'None';

        let current = this.root;
        let isLeftSkewed = true;
        while (current) {
            if (current.right) {
                isLeftSkewed = false;
                break;
            }
            current = current.left;
        }
        if (isLeftSkewed) return 'Left Skewed';

        current = this.root;
        let isRightSkewed = true;
        while (current) {
            if (current.left) {
                isRightSkewed = false;
                break;
            }
            current = current.right;
        }
        if (isRightSkewed) return 'Right Skewed';

        return 'None';
    }

    getMin() {
        if (!this.root) return null;
        let current = this.root;
        while (current.left) current = current.left;
        return current.value;
    }

    getMax() {
        if (!this.root) return null;
        let current = this.root;
        while (current.right) current = current.right;
        return current.value;
    }

    getStats() {
        if (!this.root) return null;
        return {
            height: this.getHeight(),
            nodeCount: this.getNodeCount(),
            isBalanced: this.isBalanced(),
            skewType: this.getSkewType(),
            min: this.getMin(),
            max: this.getMax()
        };
    }

    // Balance the tree using sorted array approach
    balance() {
        const steps = ["Starting tree balancing operation"];
        if (!this.root) {
            steps.push("Tree is empty, nothing to balance");
            return { success: false, message: "Tree is empty", steps };
        }

        steps.push("Performing in-order traversal to get sorted values");
        const sortedValues = this.inorder().result;
        steps.push(`Sorted values: [${sortedValues.join(', ')}]`);

        steps.push("Building balanced tree from sorted values");
        this.root = this._buildBalancedTree(sortedValues, 0, sortedValues.length - 1, steps);

        steps.push("Tree successfully balanced");
        return { success: true, message: "Tree balanced successfully", steps };
    }

    _buildBalancedTree(values, start, end, steps) {
        if (start > end) return null;

        const mid = Math.floor((start + end) / 2);
        const node = new TreeNode(values[mid]);

        steps.push(`Picking middle element ${values[mid]} as subtree root`);

        node.left = this._buildBalancedTree(values, start, mid - 1, steps);
        node.right = this._buildBalancedTree(values, mid + 1, end, steps);

        return node;
    }

    // Check if tree is empty
    isEmpty() {
        return this.root === null;
    }
}
