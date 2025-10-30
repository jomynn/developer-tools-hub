import React, { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import JsonFormatter from './pages/JsonFormatter';
import SqlFormatter from './pages/SqlFormatter';
import ApiVisualizer from './pages/ApiVisualizer';
import Base64Tool from './pages/Base64Tool';

type Page = 'home' | 'json' | 'sql' | 'api-visualizer' | 'base64';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const navigateToTool = (toolId: string) => {
    setCurrentPage(toolId as Page);
  };

  const navigateToHome = () => {
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'json':
        return <JsonFormatter onBack={navigateToHome} />;
      case 'sql':
        return <SqlFormatter onBack={navigateToHome} />;
      case 'api-visualizer':
        return <ApiVisualizer onBack={navigateToHome} />;
      case 'base64':
        return <Base64Tool onBack={navigateToHome} />;
      default:
        return <Home onSelectTool={navigateToTool} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>{renderPage()}</main>
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600 dark:text-gray-400 text-sm">
            <p>
              Developer Tools Hub &copy; {new Date().getFullYear()} - Built with
              React, TypeScript & Tailwind CSS
            </p>
            <p className="mt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 dark:text-primary-400 hover:underline"
              >
                View on GitHub
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
