export type AgentStatus = 'draft' | 'published' | 'paused'
export type AgentType = 'chat' | 'scheduled'
export type ToolType = 'platform' | 'http' | 'sandbox'
export type RunStatus = 'running' | 'success' | 'failed' | 'timeout'

export interface Agent {
    id: string
    name: string
    description?: string
    status: AgentStatus
    type: AgentType
    model: string
    systemPrompt: string
    toolIds: string[]
    memory: { windowSize: number; persistPerUser: boolean }
    interval?: string
    requiredCredentials: CredentialRef[]
    createdAt: string
    updatedAt: string
}

export interface Tool {
    id: string
    type: ToolType
    name: string
    description: string
    inputSchema: Record<string, any>
    isPublic: boolean
    url?: string
    method?: string
    code?: string
    userId?: string
    tags?: string[]
}

export interface RunLog {
    id: string
    agentId: string
    status: RunStatus
    trigger: string
    inputTokens: number
    outputTokens: number
    durationMs: number
    error?: string
    trace: TraceStep[]
    createdAt: string
}

export interface TraceStep {
    step: string
    tool?: string
    input: any
    output: any
    ms: number
    timestamp: string
}

export interface CredentialRef {
    key: string
    label: string
    url?: string
}
