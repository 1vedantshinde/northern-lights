import React, { useState } from 'react';
import { useWorkspaceStore } from '../store';
import { marked } from 'marked';

export const CodingTab: React.FC = () => {
  const { theme, agents, documents, useRAG } = useWorkspaceStore();
  const [codePrompt, setCodePrompt] = useState('');
  const [codeOutput, setCodeOutput] = useState('');
  const [draftCode, setDraftCode] = useState('// COMPILED SCRIPTS GO HERE\n// EDITS PERMITTED');
  const [running, setRunning] = useState(false);
  const isMachine = theme === 'machine';

  const codingAgent = agents.find(a => a.id === 'coding') || {
    id: 'coding',
    name: 'Coding Agent',
    systemPrompt: '',
    description: ''
  };

  const handleRunCompilerAgent = async () => {
    if (!codePrompt.trim() || running) return;
    setRunning(true);
    setCodeOutput('COMPILER INITIALIZATION...\n\n');

    let context = '';
    if (useRAG && documents.length > 0) {
      context = `\n\n[CONTEXT FROM ACTIVE FILES]\n` + documents.map(d => `File: ${d.name}\nCode:\n${d.content}`).join('\n---\n');
    }

    try {
      const { apiKey, provider, activeModel } = useWorkspaceStore.getState();
      const { streamChat } = await import('../api/providers');
      
      const stream = streamChat(provider, { baseUrl: '', apiKey }, {
        model: activeModel,
        messages: [
          { role: 'system', content: codingAgent.systemPrompt },
          { role: 'user', content: `${codePrompt}${context}` }
        ]
      });

      let fullContent = '';
      for await (const chunk of stream) {
        fullContent += chunk;
        setCodeOutput(fullContent);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Compiler connection failed';
      setCodeOutput(prev => prev + `\n\n[COMPILER ERROR] ${msg}`);
    } finally {
      setRunning(false);
    }
  };

  if (!isMachine) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '4vh' }}>
        <div className="samaritan-message" style={{ margin: 0, textAlign: 'left', fontSize: '2.5vw' }}>COMPILE CODE</div>
        
        <div style={{ display: 'flex', gap: '4vw', height: '100%' }}>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2vh' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1vh' }}>
              <input 
                type="text" value={codePrompt} onChange={e => setCodePrompt(e.target.value)}
                placeholder="DEFINE SPECIFICATION"
                style={{ flex: 1, background: 'transparent', border: 'none', borderBottom: '0.4vw solid #000', color: '#000', padding: '1vh 0', fontFamily: 'inherit', fontSize: '2vw', outline: 'none' }}
                disabled={running}
              />
              <button 
                onClick={handleRunCompilerAgent} disabled={running}
                style={{ background: '#000', color: '#FFF', border: 'none', padding: '1vh 0', fontFamily: 'inherit', fontSize: '1.5vw', cursor: 'none' }}
              >
                {running ? 'COMPILING...' : 'EXECUTE'}
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {running && !codeOutput ? (
                <div id="calculating" style={{ display: 'block', margin: 'auto', marginTop: '10vh' }}></div>
              ) : (
                <div className="samaritan-message assistant" dangerouslySetInnerHTML={{ __html: marked.parse(codeOutput || 'AWAITING SPECIFICATION.') as string }} style={{ textAlign: 'left', fontSize: '1vw' }} />
              )}
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <textarea
              value={draftCode} onChange={e => setDraftCode(e.target.value)}
              style={{ flex: 1, width: '100%', background: 'transparent', border: 'none', borderLeft: '0.2vw solid rgba(0,0,0,0.2)', color: '#000', padding: '0 2vw', fontFamily: 'inherit', fontSize: '1vw', outline: 'none', resize: 'none' }}
            />
          </div>

        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100%', gap: '4vw' }}>
      
      {/* Compiler Assistant */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ color: '#FFCC00', fontWeight: 'bold', fontSize: '1.5vw', marginBottom: '2vh' }}>{'>'} CODE_ASSISTANT</div>
        
        <div style={{ display: 'flex', gap: '1vw', marginBottom: '2vh', alignItems: 'center' }}>
          <span style={{ color: '#FFCC00', fontSize: '1.5vw' }}>{'>'}</span>
          <input 
            type="text" value={codePrompt} onChange={e => setCodePrompt(e.target.value)}
            placeholder="AWAITING QUERY..."
            style={{ flex: 1, background: 'transparent', border: 'none', borderBottom: '1px solid #0FF', color: '#0FF', padding: '1vh 0', fontFamily: 'inherit', fontSize: '1vw', outline: 'none' }}
            disabled={running}
          />
          <button 
            onClick={handleRunCompilerAgent} disabled={running}
            style={{ background: 'transparent', border: 'none', color: '#FFCC00', fontFamily: 'inherit', fontSize: '1vw', cursor: 'pointer' }}
          >
            {running ? '[ ... ]' : '[ EXEC ]'}
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {running && !codeOutput ? (
            <div className="blink" style={{ color: '#FFCC00', fontSize: '1vw' }}>COMPILING INSTRUCTIONS...</div>
          ) : (
            <div style={{ color: '#0FF', fontSize: '1vw' }}>
              <div className="markdown-body" dangerouslySetInnerHTML={{ __html: marked.parse(codeOutput || 'SYSTEM READY.') as string }} />
            </div>
          )}
        </div>
      </div>

      {/* Editor Scratchpad */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ color: '#FFCC00', fontWeight: 'bold', fontSize: '1.5vw', marginBottom: '2vh' }}>{'>'} EDITOR_WORKSPACE</div>
        <textarea
          value={draftCode} onChange={e => setDraftCode(e.target.value)}
          style={{ flex: 1, width: '100%', background: 'transparent', border: 'none', borderLeft: '1px solid rgba(255,204,0,0.3)', color: '#0FF', padding: '0 2vw', fontFamily: 'inherit', fontSize: '1vw', outline: 'none', resize: 'none', boxSizing: 'border-box' }}
        />
      </div>

    </div>
  );
};
