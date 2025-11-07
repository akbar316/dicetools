import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';

interface ApiKeyContextType {
    apiKey: string | null;
    setApiKey: (key: string) => void;
    clearApiKey: () => void;
}

const ApiKeyContext = createContext<ApiKeyContextType | undefined>(undefined);

export const ApiKeyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [apiKey, setApiKeyState] = useState<string | null>(() => sessionStorage.getItem('gemini-api-key'));

    const setApiKey = useCallback((key: string) => {
        sessionStorage.setItem('gemini-api-key', key);
        setApiKeyState(key);
    }, []);
    
    const clearApiKey = useCallback(() => {
        sessionStorage.removeItem('gemini-api-key');
        setApiKeyState(null);
    }, []);

    return (
        <ApiKeyContext.Provider value={{ apiKey, setApiKey, clearApiKey }}>
            {children}
        </ApiKeyContext.Provider>
    );
};

export const useApiKey = (): ApiKeyContextType => {
    const context = useContext(ApiKeyContext);
    if (!context) {
        throw new Error('useApiKey must be used within an ApiKeyProvider');
    }
    return context;
};
