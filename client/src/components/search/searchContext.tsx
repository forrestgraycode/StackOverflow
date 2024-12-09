import { createContext, useContext, useState, ReactNode } from "react";

/**
 * A type defining the search context state
 */
interface SearchContextType {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

/**
 * A context provider for setting/retrieving the search value state
 */
const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider = ({ children }: { children: ReactNode }) => {
    const [searchQuery, setSearchQuery] = useState("");

return (
    <SearchContext.Provider value={{ searchQuery, setSearchQuery }}>
    {children}
    </SearchContext.Provider>
);
};

/**
 * Creates a custom context hook that allows components that call it to have access to the search value state
 * @returns the search value state and its setter functions
 */
export const useSearchContext = () => {
    const context = useContext(SearchContext);
    if (!context) throw new Error("useSearchContext must be used within SearchProvider");
    return context;
};
