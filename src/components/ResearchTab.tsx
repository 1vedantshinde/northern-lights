import React, { useState } from 'react';
import { useWorkspaceStore } from '../store';
import { marked } from 'marked';

export const ResearchTab: React.FC = () => {
  const { theme, agents, updateAgent, documents, useRAG, setUseRAG } = useWorkspaceStore();
  const [topic, setTopic] = useState('');
  const [researchOutput, setResearchOutput] = useState('');
  const [running, setRunning] = useState(false);
  const isMachine = theme === 'machine';

  const researchAgent = agents.find(a => a.id === 'research') || {
    id: 'research',
    name: 'Research Agent',
    systemPrompt: '',
    description: ''
  };

  const handleUpdatePrompt = (val: string) => {
    updateAgent('research', { systemPrompt: val });
  };

  const handleRunResearch = async () => {
    if (!topic.trim() || running) return;
    setRunning(true);
    setResearchOutput('INITIALIZING SEARCH VECTORS...\n\n');

    let context = '';
    if (useRAG && documents.length > 0) {
      setResearchOutput(prev => prev + `INGESTING LOCAL KNOWLEDGE BASES: [${documents.map(d => d.name).join(', ')}]\n`);
      context = `\n\n[CONTEXT FROM LOCAL KNOWLEDGE BASE]\n` + documents.map(d => `Source: ${d.name}\nContent:\n${d.content}`).join('\n---\n');
    }

    setResearchOutput(prev => prev + `COMPILING QUERIES ON TOPIC: "${topic.toUpperCase()}"\nEXECUTING INFERENCE PROCESS...\n\n`);

    try {
      const { apiKey, provider, activeModel } = useWorkspaceStore.getState();
      const { streamChat } = await import('../api/providers');
      
      const stream = streamChat(provider, { baseUrl: '', apiKey }, {
        model: activeModel,
        messages: [
          { role: 'system', content: researchAgent.systemPrompt },
          { role: 'user', content: `Perform thorough research and compile a report on this topic: ${topic}.${context}` }
        ]
      });

      let fullContent = '';
      for await (const chunk of stream) {
        fullContent += chunk;
        setResearchOutput(fullContent);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Connection failed';
      setResearchOutput(prev => prev + `\n\n[FATAL RUNTIME ERROR] ${msg}`);
    } finally {
      setRunning(false);
    }
  };

  if (!isMachine) {
    return (
      <div style={{ display: 'flex', gap: '6vw', width: '100%', height: '100%' }}>
        
        {/* Config Panel */}
        <div style={{ width: '25vw', display: 'flex', flexDirection: 'column', gap: '2vh' }}>
          <div className="samaritan-message" style={{ margin: 0, textAlign: 'left', fontSize: '2.5vw' }}>RESEARCH PARAMS</div>
          
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '1.2vw', fontWeight: 'bold', marginBottom: '1vh', opacity: 0.5 }}>SYSTEM DIRECTIVE</span>
            <textarea
              value={researchAgent.systemPrompt}
              onChange={e => handleUpdatePrompt(e.target.value)}
              rows={8}
              style={{ background: 'transparent', border: 'none', borderBottom: '0.2vw solid #000', color: '#000', padding: '1vh 0', fontFamily: 'inherit', fontSize: '1.2vw', resize: 'none', outline: 'none' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1vw', fontSize: '1.2vw', fontWeight: 'bold' }}>
            <input 
              type="checkbox" checked={useRAG} onChange={e => setUseRAG(e.target.checked)}
              style={{ width: '1.5vw', height: '1.5vw', accentColor: '#FF0000', cursor: 'none' }}
            />
            <span>ENABLE RAG INDEX</span>
          </div>
        </div>

        {/* Execution Panel */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4vh' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1vh' }}>
            <input 
              type="text" value={topic} onChange={e => setTopic(e.target.value)}
              placeholder="DEFINE RESEARCH TOPIC"
              style={{ flex: 1, background: 'transparent', border: 'none', borderBottom: '0.4vw solid #000', color: '#000', padding: '1vh 0', fontFamily: 'inherit', fontSize: '3vw', outline: 'none' }}
              disabled={running}
            />
            <button 
              onClick={handleRunResearch} disabled={running}
              style={{ background: '#000', color: '#FFF', border: 'none', padding: '1vh 0', fontFamily: 'inherit', fontSize: '2vw', cursor: 'none' }}
            >
              {running ? 'WORKING...' : 'EXECUTE'}
            </button>
          </div>

          <div style={{ flex: 1, borderTop: '0.2vw solid rgba(0,0,0,0.2)', paddingTop: '2vh', overflowY: 'auto' }}>
            {running && !researchOutput ? (
              <div id="calculating" style={{ display: 'block', margin: 'auto' }}></div>
            ) : (
              <div 
                className="samaritan-message assistant" 
                dangerouslySetInnerHTML={{ __html: marked.parse(researchOutput || 'AWAITING DIRECTIVE.') as string }}
                style={{ textAlign: 'left', fontSize: '1.5vw' }}
              />
            )}
          </div>
        </div>

      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100%', gap: '4vw' }}>
      
      {/* Config Panel */}
      <div style={{ width: '20vw', display: 'flex', flexDirection: 'column' }}>
        <div style={{ color: '#FFCC00', fontWeight: 'bold', fontSize: '1.5vw', marginBottom: '2vh' }}>{'>'} AGENT_CONFIG</div>
        
        <div style={{ color: '#888', marginBottom: '1vh', fontSize: '1vw' }}>SYSTEM_PROMPT:</div>
        <textarea
          value={researchAgent.systemPrompt}
          onChange={e => handleUpdatePrompt(e.target.value)}
          style={{ flex: 1, background: 'transparent', border: 'none', borderBottom: '1px solid #0FF', color: '#0FF', padding: '1vh 0', fontFamily: 'inherit', fontSize: '1vw', resize: 'none', outline: 'none', marginBottom: '2vh' }}
        />

        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5vw', color: '#888', cursor: 'pointer', fontSize: '1vw' }}>
          <input type="checkbox" checked={useRAG} onChange={e => setUseRAG(e.target.checked)} style={{ accentColor: '#FFCC00' }} />
          [X] ENABLE_RAG
        </label>
      </div>

      {/* Execution Panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: '1vw', marginBottom: '2vh', alignItems: 'center' }}>
          <span style={{ color: '#FFCC00', fontSize: '1.5vw' }}>{'>'}</span>
          <input 
            type="text" value={topic} onChange={e => setTopic(e.target.value)}
            placeholder="ENTER RESEARCH TARGET..."
            style={{ flex: 1, background: 'transparent', border: 'none', borderBottom: '1px solid #0FF', color: '#0FF', padding: '1vh 0', fontFamily: 'inherit', fontSize: '1.5vw', outline: 'none' }}
            disabled={running}
          />
          <button 
            onClick={handleRunResearch} disabled={running}
            style={{ background: 'transparent', border: 'none', color: '#FFCC00', fontFamily: 'inherit', fontSize: '1.5vw', cursor: 'pointer' }}
          >
            {running ? '[ EXECUTING ]' : '[ RUN_AGENT ]'}
          </button>
        </div>

        <div style={{ color: '#FFCC00', fontWeight: 'bold', fontSize: '1vw', marginBottom: '1vh' }}>{'>'} OUTPUT_STREAM</div>
        
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {running && !researchOutput ? (
            <div className="blink" style={{ color: '#FFCC00', fontSize: '1vw' }}>INITIALIZING INFERENCE VECTORS...</div>
          ) : (
            <div style={{ color: '#0FF', fontSize: '1vw' }}>
              <div className="markdown-body" dangerouslySetInnerHTML={{ __html: marked.parse(researchOutput || 'CONSOLE IDLE.') as string }} />
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
