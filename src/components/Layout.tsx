import React from 'react';
import { useGameStore } from '../store/gameStore';
import ResourceBar from './ResourceBar';
import NavigationBar from './NavigationBar';
import CityView from './views/CityView';
import AdventurersView from './views/AdventurersView';
import QuestsView from './views/QuestsView';
import ResourcesView from './views/ResourcesView';

const Layout: React.FC = () => {
  const currentView = useGameStore((state) => state.currentView);

  const renderView = () => {
    switch (currentView) {
      case 'city':
        return <CityView />;
      case 'adventurers':
        return <AdventurersView />;
      case 'quests':
        return <QuestsView />;
      case 'resources':
        return <ResourcesView />;
      default:
        return <CityView />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-fantasy-dark overflow-hidden">
      <ResourceBar />
      <main className="flex-1 overflow-hidden">
        {renderView()}
      </main>
      <NavigationBar />
    </div>
  );
};

export default Layout;
