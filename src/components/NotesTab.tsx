import React from 'react';
import { useWorkspaceStore } from '../store';

export const NotesTab: React.FC = () => {
  const { theme, notesContent, setNotesContent } = useWorkspaceStore();
  const isMachine = theme === 'machine';

  if (!isMachine) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%' }}>
        <div className="samaritan-message" style={{ margin: 0, textAlign: 'left', marginBottom: '4vh' }}>SYSTEM NOTES</div>
        <textarea
          value={notesContent}
          onChange={(e) => setNotesContent(e.target.value)}
          placeholder="ENTER NOTES"
          style={{
            flex: 1, width: '100%', background: 'transparent', color: '#000',
            border: 'none', borderTop: '0.4vw solid #000', paddingTop: '4vh',
            fontFamily: 'inherit', fontSize: '2.5vw', outline: 'none', resize: 'none',
            textTransform: 'uppercase', lineHeight: '1.2', fontWeight: 'bold'
          }}
        />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ color: '#FFCC00', fontWeight: 'bold', fontSize: '1.5vw', marginBottom: '2vh' }}>
        {'>'} SCRATCHPAD_ACTIVE
      </div>
      <textarea
        value={notesContent}
        onChange={(e) => setNotesContent(e.target.value)}
        style={{
          flex: 1, width: '100%', background: 'transparent', color: '#0FF',
          border: 'none', borderTop: '1px dashed rgba(0,255,255,0.3)', paddingTop: '2vh',
          fontFamily: "'Courier Prime', monospace", fontSize: '1.2vw',
          outline: 'none', resize: 'none', boxSizing: 'border-box'
        }}
      />
    </div>
  );
};
