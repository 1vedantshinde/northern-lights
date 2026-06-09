import React, { useState, useEffect, useRef } from 'react';
import { useWorkspaceStore } from '../store';
import type { Tab } from '../store';
import { ChatTab } from './ChatTab';
import { ResearchTab } from './ResearchTab';
import { CodingTab } from './CodingTab';
import { NotesTab } from './NotesTab';
import { DocumentsTab } from './DocumentsTab';
import { PromptsTab } from './PromptsTab';
import { SettingsTab } from './SettingsTab';

export const MachineWorkspace: React.FC = () => {
  const { activeTab, setActiveTab, setTheme } = useWorkspaceStore();
  const [time, setTime] = useState('00:00:00:00');
  const [streamData, setStreamData] = useState<string[]>([]);
  const streamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timerId = setInterval(() => {
      const now = new Date();
      setTime(
        `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}:${String(Math.floor(now.getMilliseconds()/10)).padStart(2, '0')}`
      );
    }, 50);

    const dataId = setInterval(() => {
      const randomHex = Math.random().toString(16).substring(2, 10).toUpperCase();
      const randomLat = (Math.random() * 180 - 90).toFixed(4);
      const randomLon = (Math.random() * 360 - 180).toFixed(4);
      setStreamData(prev => {
        const newData = [...prev, `> TRACE_ID: [${randomHex}] | COORD: ${randomLat}, ${randomLon}`];
        if (newData.length > 50) return newData.slice(newData.length - 50);
        return newData;
      });
    }, 100);

    return () => {
      clearInterval(timerId);
      clearInterval(dataId);
    };
  }, []);

  useEffect(() => {
    if (streamRef.current) {
      streamRef.current.scrollTop = streamRef.current.scrollHeight;
    }
  }, [streamData]);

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
    { label: 'Chat', sub: 'ACTIVE SESSION', tab: 'chat' },
    { label: 'Research', sub: 'INTELLIGENCE GATHERING', tab: 'research' },
    { label: 'Coding', sub: 'COMPILER DIRECTIVE', tab: 'coding' },
    { label: 'Notes', sub: 'SYSTEM NOTES', tab: 'notes' },
    { label: 'Documents', sub: 'INDEXED ASSETS', tab: 'documents' },
    { label: 'Prompts', sub: 'TEMPLATE LIBRARY', tab: 'prompts' },
    { label: 'Settings', sub: 'SYSTEM CONFIG', tab: 'settings' }
  ];

  return (
    <div id="machine-ui">
      <div className="machine-scanlines"></div>
      
      {/* Background Reticule Decorator */}
      <div className="machine-reticule-bg">
        <div style={{ position: 'absolute', top: '-30px', left: '0', background: '#FFCC00', color: '#000', padding: '2px 5px', fontWeight: 'bold' }}>IRRELEVANT THREAT</div>
        <div style={{ position: 'absolute', bottom: '-25px', left: '0', color: '#FFF', fontSize: '0.8rem' }}>
          <span className="blink">REC </span> | CH 01 | <span>{time}</span>
        </div>
      </div>

      <div className="machine-return" onClick={() => setTheme(null)}>[ DISCONNECT ]</div>
      
      <div className="machine-header">
        [ ADMIN ACCESS GRANTED ]<br />
        <span style={{ color: '#FFF' }}>// SYSTEM ACTIVE</span>
      </div>

      <div className="machine-data-stream" ref={streamRef}>
        {streamData.map((line, i) => <div key={i}>{line}</div>)}
      </div>

      <div className="machine-layout">
        <div className="machine-sidebar">
          {navItems.map(item => (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className={`machine-nav-btn ${activeTab === item.tab ? 'active' : ''}`}
            >
              <div className="nav-label">{item.label}</div>
              <div className="nav-sub">{item.sub}</div>
            </button>
          ))}
        </div>

        <div className="machine-content">
          {renderActiveTab()}
        </div>
      </div>
    </div>
  );
};
