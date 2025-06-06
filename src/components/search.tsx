import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface SearchContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  highlightSearch: boolean;
  triggerSearchHighlight: () => void;
  clearSearch: () => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightSearch, setHighlightSearch] = useState(false);

  const triggerSearchHighlight = () => {
    setHighlightSearch(true);
    setTimeout(() => setHighlightSearch(false), 3000);

    const searchInput = document.querySelector('[data-search-input]') as HTMLInputElement;
    if (searchInput) {
      searchInput.focus();
      searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  // Listen for the custom clearSearch event
  useEffect(() => {
    const handleClearSearch = () => {
      clearSearch();
    };

    window.addEventListener('clearSearch', handleClearSearch);
    return () => {
      window.removeEventListener('clearSearch', handleClearSearch);
    };
  }, []);

  return (
    <SearchContext.Provider
      value={{ 
        searchQuery, 
        setSearchQuery, 
        highlightSearch, 
        triggerSearchHighlight,
        clearSearch 
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = (): SearchContextType => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within SearchProvider');
  }
  return context;
};