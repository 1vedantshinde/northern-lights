import React, { useState, useEffect } from 'react';
import { useWorkspaceStore } from '../store';
import type { Tab } from '../store';
import { ChatTab } from './ChatTab';
import { ResearchTab } from './ResearchTab';
import { CodingTab } from './CodingTab';
import { NotesTab } from './NotesTab';
import { DocumentsTab } from './DocumentsTab';
import { PromptsTab } from './PromptsTab';
import { SettingsTab } from './SettingsTab';

export const SamaritanWorkspace: React.FC = () => {
  const { activeTab, setActiveTab, setTheme } = useWorkspaceStore();
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY });
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'chat': return <ChatTab />;
      case 'research': return <ResearchTab />;
      case 'coding': return <CodingTab />;
      case 'notes': return <NotesTab />;
      case 'documents': return <DocumentsTab />;
      case 'prompts': return <PromptsTab />;
      case 'settings': return <SettingsTab />;
      default: return <ChatTab />;
    }
  };

  const navItems: { label: string; sub: string; tab: Tab }[] = [
    { label: 'Chat', sub: 'DIRECTIVE CHANNEL', tab: 'chat' },
    { label: 'Research', sub: 'KNOWLEDGE BASE', tab: 'research' },
    { label: 'Coding', sub: 'SYNTAX COMPILER', tab: 'coding' },
    { label: 'Notes', sub: 'LOCAL MEMORY', tab: 'notes' },
    { label: 'Documents', sub: 'INDEXED ASSETS', tab: 'documents' },
    { label: 'Prompts', sub: 'INSTRUCTION SETS', tab: 'prompts' },
    { label: 'Settings', sub: 'SYSTEM OVERRIDE', tab: 'settings' }
  ];

  return (
    <div id="samaritan-ui">
      <div 
        id="cursor-triangle" 
        style={{ left: cursorPos.x, top: cursorPos.y }} 
        className={isHovering ? 'cursor-active' : ''}
      ></div>

      <button className="samaritan-abort" onClick={() => setTheme(null)} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>ABORT</button>

      <div className="samaritan-layout">
        <div className="samaritan-sidebar" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
          {navItems.map(item => (
            <button
              key={item.tab}
              className={`samaritan-nav-btn ${activeTab === item.tab ? 'active' : ''}`}
              onClick={() => setActiveTab(item.tab)}
            >
              <div className="nav-label">{item.label}</div>
              <div className="nav-sub">{item.sub}</div>
            </button>
          ))}
        </div>

        <div className="samaritan-content" onMouseEnter={() => setIsHovering(false)}>
          {renderActiveTab()}
        </div>
      </div>

      <div id="status-line">
        <div className="blinking-dot"></div>
        SYSTEM ID: 404.9 // TRACKING
      </div>
    </div>
  );
};
