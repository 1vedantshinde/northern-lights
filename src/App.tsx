import { useState } from 'react';
import { useWorkspaceStore } from './store';
import { SelectionScreen } from './components/SelectionScreen';
import { BootSequence } from './components/BootSequence';
import { MachineWorkspace } from './components/MachineWorkspace';
import { SamaritanWorkspace } from './components/SamaritanWorkspace';


import type { Theme } from './store';

function App() {
  const { theme, setTheme } = useWorkspaceStore();
  const [booting, setBooting] = useState(false);
  const [bootTheme, setBootTheme] = useState<Theme>(null);

  const handleSelect = (selectedTheme: Theme) => {
    setBootTheme(selectedTheme);
    setBooting(true);
  };

  const handleBootComplete = () => {
    setBooting(false);
    setTheme(bootTheme);
    setBootTheme(null);
  };

  if (booting && bootTheme) {
    return <BootSequence theme={bootTheme} onComplete={handleBootComplete} />;
  }

  if (theme === 'machine') {
    return <MachineWorkspace />;
  }

  if (theme === 'samaritan') {
    return <SamaritanWorkspace />;
  }

  return <SelectionScreen onSelect={handleSelect} />;
}

export default App;
