import React, { useState, useEffect, useRef } from 'react';
import { useWorkspaceStore } from '../store';
import type { Message } from '../store';
import { marked } from 'marked';

export const ChatTab: React.FC = () => {
  const { 
    theme, 
    sessions, 
    activeSessionId, 
    createSession, 
    setActiveSessionId,
    addMessageToActiveSession,
    documents,
    useRAG
  } = useWorkspaceStore();

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isMachine = theme === 'machine';

  useEffect(() => {
    const chatSessions = sessions.filter(s => s.tab === 'chat');
    if (chatSessions.length === 0) {
      createSession('chat');
    } else if (!activeSessionId) {
      setActiveSessionId(chatSessions[0].id);
    }
  }, [sessions, activeSessionId]);

  const activeSession = sessions.find(s => s.id === activeSessionId);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeSession?.messages, streamingContent]);

  const handleSend = async () => {
    if (!input.trim() || isTyping || !activeSessionId) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    addMessageToActiveSession(userMsg);
    
    setInput('');
    setIsTyping(true);
    setStreamingContent('');

    const { apiKey, provider, activeModel, systemPrompt } = useWorkspaceStore.getState();
    const { streamChat } = await import('../api/providers');

    const history: Message[] = [
      { id: 'sys', role: 'system', content: systemPrompt }
    ];

    if (useRAG && documents.length > 0) {
      const docsContent = documents.map(d => `Document Name: ${d.name}\nContent:\n${d.content}`).join('\n---\n');
      history.push({
        id: 'rag',
        role: 'system',
        content: `You have access to the following local documents for RAG (Retrieval Augmented Generation). Use this information to answer if relevant:\n\n${docsContent}`
      });
    }

    if (activeSession) {
      activeSession.messages.forEach(m => {
        history.push({ id: m.id, role: m.role, content: m.content });
      });
    }
    history.push(userMsg);

    try {
      const stream = streamChat(provider, { baseUrl: '', apiKey }, {
        model: activeModel,
        messages: history.map(h => ({ role: h.role, content: h.content }))
      });

      let fullContent = '';
      for await (const chunk of stream) {
        fullContent += chunk;
        setStreamingContent(fullContent);
      }

      addMessageToActiveSession({
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: fullContent
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Inference failed';
      addMessageToActiveSession({
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `[SYSTEM ERROR] ${msg}`
      });
    } finally {
      setIsTyping(false);
      setStreamingContent('');
    }
  };

  if (!isMachine) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%' }}>
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', paddingBottom: '4vh' }}>
          {activeSession?.messages.map((msg) => (
            <div key={msg.id} className={`samaritan-message ${msg.role}`}>
              <div dangerouslySetInnerHTML={{ __html: marked.parse(msg.content) as string }} className="markdown-body" />
            </div>
          ))}
          {isTyping && streamingContent && (
            <div className="samaritan-message assistant">
              <div dangerouslySetInnerHTML={{ __html: marked.parse(streamingContent) as string }} className="markdown-body" />
            </div>
          )}
          {isTyping && !streamingContent && (
            <div className="samaritan-message assistant">
              <div id="calculating" style={{ display: 'block', borderBottomColor: '#000' }}></div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="samaritan-input-wrapper">
          <input 
            type="text" className="samaritan-input" 
            value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="ENTER DIRECTIVE" disabled={isTyping} autoFocus
          />
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2vh' }}>
        {activeSession?.messages.map((msg) => (
          <div key={msg.id} style={{ color: msg.role === 'user' ? '#0FF' : '#FFCC00', fontSize: '1vw' }}>
            <div style={{ opacity: 0.5, marginBottom: '0.5vh' }}>{'>'} {msg.role === 'user' ? 'ROOT_USER' : 'SYSTEM_RESPONSE'}</div>
            <div dangerouslySetInnerHTML={{ __html: marked.parse(msg.content) as string }} className="markdown-body" />
          </div>
        ))}
        {isTyping && streamingContent && (
          <div style={{ color: '#FFCC00', fontSize: '1vw' }}>
            <div style={{ opacity: 0.5, marginBottom: '0.5vh' }}>{'>'} SYSTEM_RESPONSE</div>
            <div dangerouslySetInnerHTML={{ __html: marked.parse(streamingContent) as string }} className="markdown-body" />
          </div>
        )}
        {isTyping && !streamingContent && (
          <div style={{ color: '#FFCC00', fontSize: '1vw' }}>
            <div style={{ opacity: 0.5, marginBottom: '0.5vh' }}>{'>'} SYSTEM_RESPONSE</div>
            <div className="blink">PROCESSING...</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div style={{ marginTop: '2vh' }}>
        <input 
          type="text" className="machine-input" 
          value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="AWAITING INPUT..." disabled={isTyping} autoFocus
        />
      </div>
    </div>
  );
};
