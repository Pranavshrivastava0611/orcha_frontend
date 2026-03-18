import { create } from 'zustand'

export interface Agent {
    id: string
    name: string
    status: string
    type: string
    model: string
    systemPrompt: string
    toolIds: string[]
    memory: { windowSize: number; persistPerUser: boolean }
    interval?: string
    requiredCredentials: any[]
    createdAt: string
}

interface AppStore {
    agents: Agent[]
    setAgents: (agents: Agent[]) => void
    selectedAgentId: string | null
    setSelectedAgentId: (id: string | null) => void
    sidebarOpen: boolean
    toggleSidebar: () => void
}

export const useAppStore = create<AppStore>((set) => ({
    agents: [],
    setAgents: (agents) => set({ agents }),
    selectedAgentId: null,
    setSelectedAgentId: (id) => set({ selectedAgentId: id }),
    sidebarOpen: true,
    toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}))
