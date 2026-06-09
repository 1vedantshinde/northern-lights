import React, { useRef } from 'react';
import { useWorkspaceStore } from '../store';

export const DocumentsTab: React.FC = () => {
  const { theme, documents, addDocument, deleteDocument, useRAG, setUseRAG } = useWorkspaceStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isMachine = theme === 'machine';

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();
      reader.onload = (event) => {
        addDocument({
          id: Date.now().toString() + '-' + i,
          name: file.name,
          content: (event.target?.result as string) || '',
          type: file.type || file.name.split('.').pop() || 'text/plain'
        });
      };
      reader.readAsText(file);
    }
  };

  if (!isMachine) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '4vh' }}>
        <div className="samaritan-message" style={{ margin: 0, textAlign: 'left' }}>SYSTEM ASSETS</div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '4vw' }}>
          <button 
            style={{ background: '#000', color: '#FFF', border: 'none', padding: '1.5vh 3vw', fontFamily: 'inherit', fontSize: '1.5vw', cursor: 'none' }}
            onClick={() => fileInputRef.current?.click()}
          >
            INGEST DATA
          </button>
          <input 
            type="file" ref={fileInputRef} onChange={handleFileUpload} multiple 
            style={{ display: 'none' }} accept=".txt,.md,.js,.ts,.py,.json,.html,.css,.rs,.go"
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '1vw', fontSize: '1.5vw' }}>
            <input 
              type="checkbox" checked={useRAG} onChange={(e) => setUseRAG(e.target.checked)}
              style={{ width: '1.5vw', height: '1.5vw', accentColor: '#FF0000', cursor: 'none' }}
            />
            <span>ENABLE RETRIEVAL AUGMENTED GENERATION</span>
          </div>
        </div>

        <div style={{ width: '100%', borderTop: '0.4vw solid #000', paddingTop: '4vh' }}>
          {documents.length === 0 ? (
            <div style={{ opacity: 0.3, fontSize: '2vw' }}>NO ASSETS FOUND.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2vh' }}>
              {documents.map(doc => (
                <div key={doc.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '0.2vw solid rgba(0,0,0,0.1)', paddingBottom: '2vh' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '2vw', fontWeight: 'bold' }}>{doc.name}</span>
                    <span style={{ fontSize: '1.2vw', opacity: 0.5 }}>{doc.type} | {doc.content.length} BYTES</span>
                  </div>
                  <button 
                    onClick={() => deleteDocument(doc.id)}
                    style={{ background: 'transparent', color: '#FF0000', border: 'none', fontSize: '1.5vw', cursor: 'none', fontWeight: 'bold' }}
                  >
                    PURGE
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ color: '#FFCC00', fontWeight: 'bold', fontSize: '1.5vw', marginBottom: '2vh' }}>
        {'>'} KNOWLEDGE_DB_ACCESS
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2vw', marginBottom: '4vh' }}>
        <button 
          onClick={() => fileInputRef.current?.click()}
          style={{ background: 'transparent', border: 'none', color: '#0FF', fontFamily: 'inherit', fontSize: '1vw', cursor: 'pointer' }}
        >
          [ UPLOAD_FILE ]
        </button>
        <input 
          type="file" ref={fileInputRef} onChange={handleFileUpload} multiple 
          style={{ display: 'none' }} accept=".txt,.md,.js,.ts,.py,.json,.html,.css,.rs,.go"
        />
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5vw', cursor: 'pointer', color: '#888', fontSize: '1vw' }}>
          <input type="checkbox" checked={useRAG} onChange={(e) => setUseRAG(e.target.checked)} style={{ accentColor: '#FFCC00' }} />
          [X] ENABLE_RAG
        </label>
      </div>

      <div style={{ color: '#FFCC00', borderBottom: '1px solid #333', paddingBottom: '1vh', marginBottom: '2vh', fontSize: '1vw' }}>
        {'>'} INDEXED_FILES
      </div>
      
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {documents.length === 0 ? (
          <div style={{ color: '#555', fontSize: '1vw' }}>[EMPTY_SET]</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1vh' }}>
            {documents.map(doc => (
              <div key={doc.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ color: '#FFF', fontSize: '1vw' }}>{doc.name}</div>
                  <div style={{ fontSize: '0.8vw', color: '#888' }}>TYPE: {doc.type} | BYTES: {doc.content.length}</div>
                </div>
                <button 
                  onClick={() => deleteDocument(doc.id)}
                  style={{ background: 'transparent', border: 'none', color: '#FF0000', fontFamily: 'inherit', cursor: 'pointer', fontSize: '1vw' }}
                >
                  [DEL]
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
