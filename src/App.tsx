import { useState } from 'react';
import { WalletProvider } from './context/WalletContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { CreateCapsule } from './pages/CreateCapsule';
import { Dashboard } from './pages/Dashboard';
import { ViewCapsule } from './pages/ViewCapsule';
import { About } from './pages/About';

function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedCapsuleId, setSelectedCapsuleId] = useState<string | undefined>();

  const handleNavigate = (page: string, capsuleId?: string) => {
    setCurrentPage(page);
    setSelectedCapsuleId(capsuleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'create':
        return <CreateCapsule onNavigate={handleNavigate} />;
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'view':
        return <ViewCapsule capsuleId={selectedCapsuleId} onNavigate={handleNavigate} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <WalletProvider>
      <div className="min-h-screen bg-dark">
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
        {renderPage()}
      </div>
    </WalletProvider>
  );
}

export default App;
