import React, { useState } from 'react';
import { useWorkspaceStore } from '../store';
import type { PromptItem } from '../store';

export const PromptsTab: React.FC = () => {
  const { theme, prompts, addPrompt, deletePrompt } = useWorkspaceStore();
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('');
  const isMachine = theme === 'machine';

  const handleAddPrompt = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    const item: PromptItem = {
      id: Date.now().toString(),
      title: newTitle,
      content: newContent,
      tags: newTags.split(',').map(t => t.trim()).filter(Boolean)
    };
    addPrompt(item);
    setNewTitle('');
    setNewContent('');
    setNewTags('');
  };

  if (!isMachine) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '4vh' }}>
        <div className="samaritan-message" style={{ margin: 0, textAlign: 'left' }}>SYSTEM DIRECTIVES</div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4vw', width: '100%' }}>
          
          {/* Add Prompt */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2vh' }}>
            <span style={{ fontSize: '1.5vw', fontWeight: 'bold', borderBottom: '0.4vw solid #000', paddingBottom: '1vh' }}>REGISTER NEW</span>
            <input 
              type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)}
              placeholder="TITLE"
              style={{ background: 'transparent', border: 'none', borderBottom: '0.2vw solid #000', color: '#000', padding: '1vh 0', fontFamily: 'inherit', fontSize: '2vw', outline: 'none' }}
            />
            <textarea 
              value={newContent} onChange={e => setNewContent(e.target.value)}
              placeholder="CONTENT" rows={3}
              style={{ background: 'transparent', border: '0.2vw solid #000', color: '#000', padding: '2vh', fontFamily: 'inherit', fontSize: '1.5vw', outline: 'none', resize: 'none' }}
            />
            <input 
              type="text" value={newTags} onChange={e => setNewTags(e.target.value)}
              placeholder="TAGS (COMMA SEPARATED)"
              style={{ background: 'transparent', border: 'none', borderBottom: '0.2vw solid #000', color: '#000', padding: '1vh 0', fontFamily: 'inherit', fontSize: '1.5vw', outline: 'none' }}
            />
            <button 
              onClick={handleAddPrompt}
              style={{ background: '#000', color: '#FFF', border: 'none', padding: '1.5vh', fontFamily: 'inherit', fontSize: '1.5vw', cursor: 'none', alignSelf: 'flex-start' }}
            >
              SUBMIT
            </button>
          </div>

          {/* List Prompts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2vh' }}>
            <span style={{ fontSize: '1.5vw', fontWeight: 'bold', borderBottom: '0.4vw solid #000', paddingBottom: '1vh' }}>AVAILABLE</span>
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2vh' }}>
              {prompts.map(p => (
                <div key={p.id} style={{ borderBottom: '0.2vw solid rgba(0,0,0,0.2)', paddingBottom: '2vh' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1vh' }}>
                    <span style={{ fontSize: '2vw', fontWeight: 'bold' }}>{p.title}</span>
                    <button 
                      onClick={() => deletePrompt(p.id)}
                      style={{ background: 'transparent', color: '#FF0000', border: 'none', fontSize: '1.5vw', cursor: 'none', fontWeight: 'bold' }}
                    >
                      X
                    </button>
                  </div>
                  <div style={{ fontSize: '1.2vw', opacity: 0.8, marginBottom: '1vh', textTransform: 'none' }}>{p.content}</div>
                  <div style={{ display: 'flex', gap: '1vw', flexWrap: 'wrap' }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ fontSize: '1vw', padding: '0.5vh 1vw', border: '0.1vw solid #000' }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100%', gap: '4vw' }}>
      
      {/* Add New Panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ color: '#FFCC00', fontWeight: 'bold', fontSize: '1.5vw', marginBottom: '2vh' }}>{'>'} NEW_TEMPLATE</div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2vh' }}>
          <input 
            type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)}
            placeholder="TITLE"
            style={{ background: 'transparent', border: 'none', borderBottom: '1px solid #0FF', color: '#0FF', padding: '1vh 0', fontFamily: 'inherit', fontSize: '1vw', outline: 'none' }}
          />
          <textarea 
            value={newContent} onChange={e => setNewContent(e.target.value)}
            placeholder="CONTENT" rows={5}
            style={{ background: 'transparent', border: '1px solid #0FF', color: '#0FF', padding: '1vh', fontFamily: 'inherit', fontSize: '1vw', outline: 'none', resize: 'none' }}
          />
          <input 
            type="text" value={newTags} onChange={e => setNewTags(e.target.value)}
            placeholder="TAGS"
            style={{ background: 'transparent', border: 'none', borderBottom: '1px solid #0FF', color: '#0FF', padding: '1vh 0', fontFamily: 'inherit', fontSize: '1vw', outline: 'none' }}
          />
          <button 
            onClick={handleAddPrompt}
            style={{ alignSelf: 'flex-start', background: 'transparent', border: 'none', color: '#FFCC00', fontFamily: 'inherit', fontSize: '1vw', cursor: 'pointer' }}
          >
            [ COMMIT ]
          </button>
        </div>
      </div>

      {/* List Panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ color: '#FFCC00', fontWeight: 'bold', fontSize: '1.5vw', marginBottom: '2vh' }}>{'>'} STORED_TEMPLATES</div>
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2vh' }}>
          {prompts.map(p => (
            <div key={p.id} style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5vh' }}>
                <span style={{ color: '#FFF', fontSize: '1.2vw' }}>{p.title}</span>
                <button 
                  onClick={() => deletePrompt(p.id)}
                  style={{ background: 'transparent', border: 'none', color: '#FF0000', cursor: 'pointer', fontSize: '1vw' }}
                >
                  [DEL]
                </button>
              </div>
              <div style={{ color: '#888', fontSize: '1vw', marginBottom: '1vh' }}>{p.content}</div>
              <div style={{ display: 'flex', gap: '0.5vw' }}>
                {p.tags.map(t => <span key={t} style={{ fontSize: '0.8vw', color: '#0FF', opacity: 0.5 }}>#{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
