import { create } from 'zustand'

interface Message {
    id: string
    role: 'user' | 'assistant' | 'tool' | 'system'
    content: string
    toolName?: string
    toolInput?: unknown
    toolOutput?: unknown
    isCredentialRequest?: boolean
    timestamp: string
    status?: 'success' | 'failed' | 'running'
}

interface AppStore {
    // Sidebar
    sidebarOpen: boolean
    toggleSidebar: () => void
    setSidebarOpen: (v: boolean) => void

    // Active agent (for builder)
    activeAgentId: string | null
    setActiveAgentId: (id: string | null) => void

    // Chat
    chatHistory: Message[]
    appendMessage: (msg: Message) => void
    clearChat: () => void

    // Agent running state
    isAgentRunning: boolean
    setAgentRunning: (v: boolean) => void

    // Command palette
    commandPaletteOpen: boolean
    setCommandPaletteOpen: (v: boolean) => void
}

export const useAppStore = create<AppStore>((set) => ({
    // Sidebar
    sidebarOpen: true,
    toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
    setSidebarOpen: (v) => set({ sidebarOpen: v }),

    // Active agent
    activeAgentId: null,
    setActiveAgentId: (id) => set({ activeAgentId: id }),

    // Chat
    chatHistory: [],
    appendMessage: (msg) => set((s) => ({ chatHistory: [...s.chatHistory, msg] })),
    clearChat: () => set({ chatHistory: [] }),

    // Agent running
    isAgentRunning: false,
    setAgentRunning: (v) => set({ isAgentRunning: v }),

    // Command palette
    commandPaletteOpen: false,
    setCommandPaletteOpen: (v) => set({ commandPaletteOpen: v }),
}))
