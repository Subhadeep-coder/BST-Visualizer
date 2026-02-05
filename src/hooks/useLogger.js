import { useState, useCallback } from 'react';

export const useLogger = () => {
    const [logs, setLogs] = useState([]);

    const addLog = useCallback((type, message, steps = []) => {
        const timestamp = new Date().toLocaleTimeString();
        setLogs(prev => [{ type, message, timestamp, steps }, ...prev]);
    }, []);

    const clearLogs = useCallback(() => {
        setLogs([]);
    }, []);

    return {
        logs,
        addLog,
        clearLogs
    };
};
