import React from 'react';
import { useWorkspaceStore } from '../store';
import { providers } from '../api/providers';

export const SettingsTab: React.FC = () => {
  const { 
    theme, setTheme, 
    provider, setProvider, 
    apiKey, setApiKey, 
    activeModel, setActiveModel,
    systemPrompt, setSystemPrompt
  } = useWorkspaceStore();

  const isMachine = theme === 'machine';

  if (!isMachine) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '4vh' }}>
        <div className="samaritan-message" style={{ margin: 0, textAlign: 'left' }}>SYSTEM SETTINGS</div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4vw' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1vh' }}>
            <span style={{ opacity: 0.3, fontSize: '1.2vw' }}>ENVIRONMENT</span>
            <button 
              style={{ background: 'transparent', color: '#000', border: 'none', borderBottom: '0.2vw solid #000', padding: '1vh 0', fontFamily: 'inherit', fontSize: '2vw', textAlign: 'left', cursor: 'none' }}
              onClick={() => setTheme('machine')}
            >
              BOOT MACHINE
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1vh' }}>
            <span style={{ opacity: 0.3, fontSize: '1.2vw' }}>PROVIDER</span>
            <select 
              value={provider} 
              onChange={e => setProvider(e.target.value)}
              style={{ background: 'transparent', border: 'none', borderBottom: '0.2vw solid #000', color: '#000', padding: '1vh 0', fontFamily: 'inherit', fontSize: '2vw', cursor: 'none', outline: 'none', WebkitAppearance: 'none' }}
            >
              {Object.keys(providers).map(p => <option key={p} value={p}>{p.toUpperCase()}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1vh', gridColumn: '1 / -1' }}>
            <span style={{ opacity: 0.3, fontSize: '1.2vw' }}>ACCESS KEY</span>
            <input 
              type="password" 
              value={apiKey} 
              onChange={e => setApiKey(e.target.value)}
              placeholder="OMITTED FOR SECURITY"
              style={{ background: 'transparent', border: 'none', borderBottom: '0.2vw solid #000', color: '#000', padding: '1vh 0', fontFamily: 'inherit', fontSize: '2vw', outline: 'none' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1vh', gridColumn: '1 / -1' }}>
            <span style={{ opacity: 0.3, fontSize: '1.2vw' }}>MODEL IDENTIFIER</span>
            <input 
              type="text" 
              value={activeModel} 
              onChange={e => setActiveModel(e.target.value)}
              style={{ background: 'transparent', border: 'none', borderBottom: '0.2vw solid #000', color: '#000', padding: '1vh 0', fontFamily: 'inherit', fontSize: '2vw', outline: 'none' }}
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1vh', gridColumn: '1 / -1' }}>
            <span style={{ opacity: 0.3, fontSize: '1.2vw' }}>GLOBAL INSTRUCTION</span>
            <textarea 
              value={systemPrompt} 
              onChange={e => setSystemPrompt(e.target.value)}
              rows={2}
              style={{ background: 'transparent', border: '0.2vw solid #000', color: '#000', padding: '2vh', fontFamily: 'inherit', fontSize: '1.5vw', outline: 'none', resize: 'none' }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2vh' }}>
      <div style={{ color: '#FFCC00', fontWeight: 'bold', fontSize: '1.5vw' }}>{'>'} SYSTEM CONFIGURATION</div>

      <div style={{ display: 'flex', gap: '1vw', alignItems: 'center' }}>
        <span style={{ opacity: 0.5, width: '15vw', fontSize: '1vw' }}>INTERFACE:</span>
        <button 
          onClick={() => setTheme('samaritan')}
          style={{ background: 'transparent', border: 'none', color: '#FFCC00', fontFamily: 'inherit', fontSize: '1vw', cursor: 'pointer', textAlign: 'left' }}
        >
          [ BOOT SAMARITAN ]
        </button>
      </div>

      <div style={{ display: 'flex', gap: '1vw', alignItems: 'center' }}>
        <span style={{ opacity: 0.5, width: '15vw', fontSize: '1vw' }}>PROVIDER:</span>
        <select 
          value={provider} 
          onChange={e => setProvider(e.target.value)}
          style={{ flex: 1, background: 'transparent', border: 'none', borderBottom: '1px solid #0FF', color: '#0FF', padding: '1vh 0', fontFamily: 'inherit', fontSize: '1vw', outline: 'none', cursor: 'pointer' }}
        >
          {Object.keys(providers).map(p => <option key={p} value={p}>{p.toUpperCase()}</option>)}
        </select>
      </div>

      <div style={{ display: 'flex', gap: '1vw', alignItems: 'center' }}>
        <span style={{ opacity: 0.5, width: '15vw', fontSize: '1vw' }}>AUTH_TOKEN:</span>
        <input 
          type="password" 
          value={apiKey} 
          onChange={e => setApiKey(e.target.value)}
          style={{ flex: 1, background: 'transparent', border: 'none', borderBottom: '1px solid #0FF', color: '#0FF', padding: '1vh 0', fontFamily: 'inherit', fontSize: '1vw', outline: 'none' }}
          placeholder="<ENCRYPTED>"
        />
      </div>

      <div style={{ display: 'flex', gap: '1vw', alignItems: 'center' }}>
        <span style={{ opacity: 0.5, width: '15vw', fontSize: '1vw' }}>TARGET_MODEL:</span>
        <input 
          type="text" 
          value={activeModel} 
          onChange={e => setActiveModel(e.target.value)}
          style={{ flex: 1, background: 'transparent', border: 'none', borderBottom: '1px solid #0FF', color: '#0FF', padding: '1vh 0', fontFamily: 'inherit', fontSize: '1vw', outline: 'none' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '1vw', alignItems: 'flex-start' }}>
        <span style={{ opacity: 0.5, width: '15vw', fontSize: '1vw' }}>ROOT_PROMPT:</span>
        <textarea 
          value={systemPrompt} 
          onChange={e => setSystemPrompt(e.target.value)}
          rows={3}
          style={{ flex: 1, background: 'transparent', border: '1px solid #0FF', color: '#0FF', padding: '2vh', fontFamily: 'inherit', fontSize: '1vw', outline: 'none', resize: 'none' }}
        />
      </div>
    </div>
  );
};
