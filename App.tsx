import React, { useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import QRCodeModal from './components/QRCodeModal';
import HomeView from './views/HomeView';
import CardView from './views/CardView';
import SettingsView from './views/SettingsView';
import { TabId } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-bg text-[#111827] font-sans">
      <Header />

      <main className="flex-1 p-4 pb-[86px] overflow-y-auto">
        {activeTab === 'home' && <HomeView />}
        
        {activeTab === 'card' && (
          <CardView onShowQR={() => setIsQRModalOpen(true)} />
        )}
        
        {activeTab === 'settings' && <SettingsView />}
      </main>

      <QRCodeModal 
        isOpen={isQRModalOpen} 
        onClose={() => setIsQRModalOpen(false)} 
      />

      <BottomNav 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
    </div>
  );
};

export default App;