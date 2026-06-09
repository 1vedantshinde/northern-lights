import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'machine' | 'samaritan' | null;
export type Tab = 'chat' | 'research' | 'coding' | 'notes' | 'documents' | 'prompts' | 'settings';

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface Session {
  id: string;
  title: string;
  messages: Message[];
  tab: Tab;
}

export interface Document {
  id: string;
  name: string;
  content: string;
  type: string;
}

export interface PromptItem {
  id: string;
  title: string;
  content: string;
  tags: string[];
}

export interface AgentConfig {
  id: string;
  name: string;
  systemPrompt: string;
  description: string;
}

interface WorkspaceState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  
  // Sessions
  sessions: Session[];
  activeSessionId: string | null;
  createSession: (tab: Tab, title?: string) => string;
  setActiveSessionId: (id: string | null) => void;
  addMessageToActiveSession: (msg: Message) => void;
  clearActiveSessionMessages: () => void;
  deleteSession: (id: string) => void;

  // RAG / Documents
  documents: Document[];
  addDocument: (doc: Document) => void;
  deleteDocument: (id: string) => void;
  useRAG: boolean;
  setUseRAG: (use: boolean) => void;

  // Prompts
  prompts: PromptItem[];
  addPrompt: (prompt: PromptItem) => void;
  deletePrompt: (id: string) => void;

  // Settings
  apiKey: string;
  setApiKey: (key: string) => void;
  provider: string;
  setProvider: (provider: string) => void;
  activeModel: string;
  setActiveModel: (model: string) => void;
  systemPrompt: string;
  setSystemPrompt: (prompt: string) => void;
  temperature: number;
  setTemperature: (temp: number) => void;
  maxTokens: number;
  setMaxTokens: (tokens: number) => void;

  // Note Pad
  notesContent: string;
  setNotesContent: (content: string) => void;

  // Agents
  agents: AgentConfig[];
  updateAgent: (id: string, updates: Partial<AgentConfig>) => void;
  activeAgentId: string;
  setActiveAgentId: (id: string) => void;
}

const defaultAgents: AgentConfig[] = [
  { id: 'general', name: 'General Assistant', systemPrompt: 'You are a highly capable general intelligence system.', description: 'For general analysis and task execution.' },
  { id: 'research', name: 'Research Agent', systemPrompt: 'You are an advanced research intelligence. Analyze sources meticulously, cross-reference data, and provide comprehensive syntheses with citations.', description: 'For deep information gathering and literature analysis.' },
  { id: 'coding', name: 'Coding Agent', systemPrompt: 'You are a senior compiler and systems engineer. Write optimized, secure, and clean code. Explain architectural decisions briefly.', description: 'For systems programming and transpile pipeline tasks.' },
  { id: 'writing', name: 'Writing Agent', systemPrompt: 'You are a technical editor. Refine drafts, improve clarity, maintain formal tone, and ensure information density.', description: 'For drafting, editing, and content formatting.' }
];

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      theme: null,
      setTheme: (theme) => set({ theme }),
      activeTab: 'chat',
      setActiveTab: (tab) => set({ activeTab: tab }),

      sessions: [],
      activeSessionId: null,
      createSession: (tab, title) => {
        const id = Date.now().toString();
        const newSession: Session = {
          id,
          title: title || `${tab.toUpperCase()} SESSION ${id.substring(8)}`,
          messages: [],
          tab
        };
        set(state => ({
          sessions: [...state.sessions, newSession],
          activeSessionId: id
        }));
        return id;
      },
      setActiveSessionId: (activeSessionId) => set({ activeSessionId }),
      addMessageToActiveSession: (msg) => set(state => {
        const activeId = state.activeSessionId;
        if (!activeId) return {};
        return {
          sessions: state.sessions.map(s => s.id === activeId ? { ...s, messages: [...s.messages, msg] } : s)
        };
      }),
      clearActiveSessionMessages: () => set(state => {
        const activeId = state.activeSessionId;
        if (!activeId) return {};
        return {
          sessions: state.sessions.map(s => s.id === activeId ? { ...s, messages: [] } : s)
        };
      }),
      deleteSession: (id) => set(state => {
        const filtered = state.sessions.filter(s => s.id !== id);
        let active = state.activeSessionId;
        if (active === id) {
          active = filtered.length > 0 ? filtered[filtered.length - 1].id : null;
        }
        return { sessions: filtered, activeSessionId: active };
      }),

      documents: [],
      addDocument: (doc) => set(state => ({ documents: [...state.documents, doc] })),
      deleteDocument: (id) => set(state => ({ documents: state.documents.filter(d => d.id !== id) })),
      useRAG: false,
      setUseRAG: (useRAG) => set({ useRAG }),

      prompts: [
        { id: '1', title: 'System Diagnostics', content: 'Perform a full diagnostic run on the following input: ', tags: ['debug', 'diagnose'] },
        { id: '2', title: 'Translate To QASM', content: 'Compile the following high level description into OpenQASM 2.0: ', tags: ['quantum', 'code'] }
      ],
      addPrompt: (prompt) => set(state => ({ prompts: [...state.prompts, prompt] })),
      deletePrompt: (id) => set(state => ({ prompts: state.prompts.filter(p => p.id !== id) })),

      apiKey: '',
      setApiKey: (apiKey) => set({ apiKey }),
      provider: 'openai',
      setProvider: (provider) => set({ provider }),
      activeModel: 'gpt-3.5-turbo',
      setActiveModel: (activeModel) => set({ activeModel }),
      systemPrompt: 'You are a highly capable AI system.',
      setSystemPrompt: (systemPrompt) => set({ systemPrompt }),
      temperature: 0.7,
      setTemperature: (temperature) => set({ temperature }),
      maxTokens: 2048,
      setMaxTokens: (maxTokens) => set({ maxTokens }),

      notesContent: '// SYSTEM NOTE SCRATCHPAD\n// ENTER SCRATCH NOTES HERE...',
      setNotesContent: (notesContent) => set({ notesContent }),

      agents: defaultAgents,
      updateAgent: (id, updates) => set(state => ({
        agents: state.agents.map(a => a.id === id ? { ...a, ...updates } : a)
      })),
      activeAgentId: 'general',
      setActiveAgentId: (activeAgentId) => set({ activeAgentId }),
    }),
    {
      name: 'ai-workspace-storage-v2',
    }
  )
);
