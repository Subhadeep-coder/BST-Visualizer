import { useState, useRef, useEffect } from 'react';

const TreeCanvas = ({ nodes, highlightedNodes = [], searchPath = [], arrows = [] }) => {
    const svgRef = useRef(null);
    const containerRef = useRef(null);

    // Pan and zoom state
    const [viewBox, setViewBox] = useState({ x: 0, y: 0, width: 2400, height: 1600 });
    const [zoom, setZoom] = useState(1);
    const [isPanning, setIsPanning] = useState(false);
    const [panStart, setPanStart] = useState({ x: 0, y: 0 });

    // Find node position by value
    const findNode = (value) => nodes.find(node => node.value === value);

    // Handle mouse wheel for zoom
    const handleWheel = (e) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? 0.9 : 1.1;
        const newZoom = Math.max(0.1, Math.min(5, zoom * delta));

        setZoom(newZoom);

        // Adjust viewBox for zoom
        const centerX = viewBox.x + viewBox.width / 2;
        const centerY = viewBox.y + viewBox.height / 2;
        const newWidth = 2400 / newZoom;
        const newHeight = 1600 / newZoom;

        setViewBox({
            x: centerX - newWidth / 2,
            y: centerY - newHeight / 2,
            width: newWidth,
            height: newHeight
        });
    };

    // Handle mouse down for panning
    const handleMouseDown = (e) => {
        if (e.button === 0) { // Left mouse button
            setIsPanning(true);
            setPanStart({ x: e.clientX, y: e.clientY });
        }
    };

    // Handle mouse move for panning
    const handleMouseMove = (e) => {
        if (!isPanning) return;

        const dx = (e.clientX - panStart.x) * (viewBox.width / (containerRef.current?.clientWidth || 800));
        const dy = (e.clientY - panStart.y) * (viewBox.height / (containerRef.current?.clientHeight || 600));

        setViewBox(prev => ({
            ...prev,
            x: prev.x - dx,
            y: prev.y - dy
        }));

        setPanStart({ x: e.clientX, y: e.clientY });
    };

    // Handle mouse up
    const handleMouseUp = () => {
        setIsPanning(false);
    };

    // Reset view
    const resetView = () => {
        setZoom(1);
        setViewBox({ x: 0, y: 0, width: 2400, height: 1600 });
    };

    // Zoom in/out buttons
    const handleZoomIn = () => {
        const newZoom = Math.min(5, zoom * 1.2);
        setZoom(newZoom);
        const centerX = viewBox.x + viewBox.width / 2;
        const centerY = viewBox.y + viewBox.height / 2;
        const newWidth = 2400 / newZoom;
        const newHeight = 1600 / newZoom;
        setViewBox({
            x: centerX - newWidth / 2,
            y: centerY - newHeight / 2,
            width: newWidth,
            height: newHeight
        });
    };

    const handleZoomOut = () => {
        const newZoom = Math.max(0.1, zoom * 0.8);
        setZoom(newZoom);
        const centerX = viewBox.x + viewBox.width / 2;
        const centerY = viewBox.y + viewBox.height / 2;
        const newWidth = 2400 / newZoom;
        const newHeight = 1600 / newZoom;
        setViewBox({
            x: centerX - newWidth / 2,
            y: centerY - newHeight / 2,
            width: newWidth,
            height: newHeight
        });
    };

    // Draw edges between nodes
    const renderEdges = () => {
        return nodes.map((node, index) => {
            if (node.parent === null) return null;

            const parentNode = findNode(node.parent);
            if (!parentNode) return null;

            return (
                <line
                    key={`edge-${index}`}
                    x1={parentNode.x}
                    y1={parentNode.y}
                    x2={node.x}
                    y2={node.y}
                    stroke="#4B5563"
                    strokeWidth="2"
                    className="transition-all duration-300"
                />
            );
        });
    };

    // Draw nodes
    const renderNodes = () => {
        return nodes.map((node, index) => {
            const isHighlighted = highlightedNodes.includes(node.value);
            const isInSearchPath = searchPath.includes(node.value);

            return (
                <g key={`node-${index}`} className="transition-all duration-300">
                    <circle
                        cx={node.x}
                        cy={node.y}
                        r="25"
                        fill={isHighlighted ? '#3B82F6' : isInSearchPath ? '#10B981' : '#1F2937'}
                        stroke={isHighlighted ? '#60A5FA' : isInSearchPath ? '#34D399' : '#6B7280'}
                        strokeWidth="3"
                        className="transition-all duration-300"
                    />
                    <text
                        x={node.x}
                        y={node.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="white"
                        fontSize="16"
                        fontWeight="bold"
                        className="select-none"
                    >
                        {node.value}
                    </text>
                </g>
            );
        });
    };

    // Draw traversal arrows
    const renderArrows = () => {
        return arrows.map((arrow, index) => {
            const fromNode = findNode(arrow.from);
            const toNode = findNode(arrow.to);

            if (!fromNode || !toNode) return null;

            // Calculate arrow direction
            const dx = toNode.x - fromNode.x;
            const dy = toNode.y - fromNode.y;
            const angle = Math.atan2(dy, dx);

            // Offset from node center
            const offset = 30;
            const startX = fromNode.x + Math.cos(angle) * offset;
            const startY = fromNode.y + Math.sin(angle) * offset;
            const endX = toNode.x - Math.cos(angle) * offset;
            const endY = toNode.y - Math.sin(angle) * offset;

            // Arrow head points
            const arrowLength = 10;
            const arrowAngle = Math.PI / 6;
            const arrowX1 = endX - arrowLength * Math.cos(angle - arrowAngle);
            const arrowY1 = endY - arrowLength * Math.sin(angle - arrowAngle);
            const arrowX2 = endX - arrowLength * Math.cos(angle + arrowAngle);
            const arrowY2 = endY - arrowLength * Math.sin(angle + arrowAngle);

            return (
                <g key={`arrow-${index}`} className="animate-pulse">
                    {/* Arrow line */}
                    <line
                        x1={startX}
                        y1={startY}
                        x2={endX}
                        y2={endY}
                        stroke="#F59E0B"
                        strokeWidth="3"
                        markerEnd="url(#arrowhead)"
                    />
                    {/* Arrow head */}
                    <polygon
                        points={`${endX},${endY} ${arrowX1},${arrowY1} ${arrowX2},${arrowY2}`}
                        fill="#F59E0B"
                    />
                </g>
            );
        });
    };

    return (
        <div className="relative w-full h-full bg-gray-800 rounded-lg shadow-xl overflow-hidden">
            {/* Zoom Controls */}
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                <button
                    onClick={handleZoomIn}
                    className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg shadow-lg transition-colors"
                    title="Zoom In"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                </button>
                <button
                    onClick={handleZoomOut}
                    className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg shadow-lg transition-colors"
                    title="Zoom Out"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                </button>
                <button
                    onClick={resetView}
                    className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg shadow-lg transition-colors"
                    title="Reset View"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                </button>
            </div>

            {/* Zoom Level Indicator */}
            <div className="absolute top-4 left-4 z-10 bg-gray-700 text-white px-3 py-1 rounded-lg shadow-lg text-sm">
                Zoom: {(zoom * 100).toFixed(0)}%
            </div>

            {/* Instructions */}
            <div className="absolute bottom-4 left-4 z-10 bg-gray-700 text-gray-300 px-3 py-2 rounded-lg shadow-lg text-xs">
                <div>🖱️ Click and drag to pan</div>
                <div>🔍 Scroll to zoom</div>
            </div>

            {/* SVG Canvas */}
            <svg
                ref={svgRef}
                width="100%"
                height="100%"
                viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`}
                className={`w-full h-full ${isPanning ? 'cursor-grabbing' : 'cursor-grab'}`}
                onWheel={handleWheel}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                style={{ touchAction: 'none' }}
            >
                {/* Define arrow marker */}
                <defs>
                    <marker
                        id="arrowhead"
                        markerWidth="10"
                        markerHeight="10"
                        refX="5"
                        refY="5"
                        orient="auto"
                    >
                        <polygon points="0 0, 10 5, 0 10" fill="#F59E0B" />
                    </marker>
                </defs>

                {/* Render edges first (behind nodes) */}
                {renderEdges()}

                {/* Render arrows */}
                {renderArrows()}

                {/* Render nodes on top */}
                {renderNodes()}

                {/* Empty tree message */}
                {nodes.length === 0 && (
                    <text
                        x={viewBox.x + viewBox.width / 2}
                        y={viewBox.y + viewBox.height / 2}
                        textAnchor="middle"
                        fill="#9CA3AF"
                        fontSize="24"
                        fontWeight="500"
                    >
                        Tree is empty. Insert nodes to visualize.
                    </text>
                )}
            </svg>
        </div>
    );
};

export default TreeCanvas;
