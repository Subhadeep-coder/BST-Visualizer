import React from 'react';

const TreeStats = ({ stats }) => {
    if (!stats) {
        return (
            <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
                <h2 className="text-2xl font-bold text-white mb-4">Tree Statistics</h2>
                <p className="text-gray-500 text-center py-4">Build a tree to see statistics</p>
            </div>
        );
    }

    const StatItem = ({ label, value, colorClass = "text-blue-400" }) => (
        <div className="flex justify-between items-center p-3 bg-gray-900/50 rounded-lg border border-gray-700/30">
            <span className="text-gray-400 font-medium">{label}:</span>
            <span className={`font-bold ${colorClass}`}>{value}</span>
        </div>
    );

    return (
        <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6">Tree Statistics</h2>

            <div className="space-y-3">
                <StatItem
                    label="Total Nodes"
                    value={stats.nodeCount}
                    colorClass="text-green-400"
                />
                <StatItem
                    label="Tree Height"
                    value={stats.height}
                    colorClass="text-yellow-400"
                />
                <StatItem
                    label="Balance Status"
                    value={stats.isBalanced ? "✅ Balanced" : "❌ Unbalanced"}
                    colorClass={stats.isBalanced ? "text-green-400" : "text-red-400"}
                />
                <StatItem
                    label="Skew Status"
                    value={stats.skewType}
                    colorClass={stats.skewType === "None" ? "text-blue-400" : "text-orange-400"}
                />
                <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="flex flex-col p-3 bg-gray-900/50 rounded-lg border border-gray-700/30">
                        <span className="text-gray-400 text-xs uppercase tracking-wider mb-1">Min Value</span>
                        <span className="text-xl font-bold text-purple-400">{stats.min}</span>
                    </div>
                    <div className="flex flex-col p-3 bg-gray-900/50 rounded-lg border border-gray-700/30">
                        <span className="text-gray-400 text-xs uppercase tracking-wider mb-1">Max Value</span>
                        <span className="text-xl font-bold text-pink-400">{stats.max}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TreeStats;
