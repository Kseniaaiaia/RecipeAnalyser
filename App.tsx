import React, { useState, useCallback } from 'react';
import InputView from './components/InputView';
import LoadingView from './components/LoadingView';
import ResultView from './components/ResultView';
import { MOCK_RECIPE } from './constants';
import { AppView, Recipe } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('input');
  const [currentUrl, setCurrentUrl] = useState<string>('');
  // In a real app, this would be fetched data. For now, we rely on the mock.
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  const handleUrlSubmit = useCallback((url: string) => {
    setCurrentUrl(url);
    setView('loading');

    // Simulate processing time for the "Mock" API
    setTimeout(() => {
      // In a real scenario, we would send 'url' to an API here.
      // We're updating the mock sourceUrl to reflect the input for realism in the UI.
      const updatedMock = {
        ...MOCK_RECIPE,
        sourceUrl: url,
      };
      setRecipe(updatedMock);
      setView('result');
    }, 4500); // 4.5 seconds to enjoy the loading animation
  }, []);

  const handleReset = useCallback(() => {
    setRecipe(null);
    setCurrentUrl('');
    setView('input');
  }, []);

  return (
    <div className="font-sans antialiased text-gray-900">
      {view === 'input' && <InputView onSubmit={handleUrlSubmit} />}
      {view === 'loading' && <LoadingView />}
      {view === 'result' && recipe && (
        <ResultView recipe={recipe} onReset={handleReset} />
      )}
    </div>
  );
};

export default App;