import React from 'react';
import { useWorkspaceStore } from '../store';
import { providers } from '../api/providers';

export const ModelControl: React.FC = () => {
  const { provider, setProvider, apiKey, setApiKey, activeModel, setActiveModel } = useWorkspaceStore();

  return (
    <div style={{ position: 'absolute', top: 10, right: 150, background: 'rgba(0,0,0,0.8)', color: '#FFF', padding: 10, border: '1px solid #333', zIndex: 100, fontSize: '0.8rem', fontFamily: 'monospace' }}>
      <div>
        <label>PROVIDER:</label>
        <select value={provider} onChange={e => setProvider(e.target.value)} style={{ marginLeft: 5, background: '#111', color: '#FFF', border: '1px solid #333' }}>
          {Object.keys(providers).map(p => <option key={p} value={p}>{p.toUpperCase()}</option>)}
        </select>
      </div>
      <div style={{ marginTop: 5 }}>
        <label>API KEY:</label>
        <input type="password" value={apiKey} onChange={e => setApiKey(e.target.value)} style={{ marginLeft: 5, background: '#111', color: '#FFF', border: '1px solid #333', width: 100 }} />
      </div>
      <div style={{ marginTop: 5 }}>
        <label>MODEL:</label>
        <input type="text" value={activeModel} onChange={e => setActiveModel(e.target.value)} style={{ marginLeft: 5, background: '#111', color: '#FFF', border: '1px solid #333', width: 100 }} />
      </div>
    </div>
  );
};
