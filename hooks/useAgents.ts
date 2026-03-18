import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Agent } from '@/types'

export function useAgents() {
    return useQuery<Agent[]>({
        queryKey: ['agents'],
        queryFn: async () => (await api.get('/agents')).data,
    })
}

export function useAgent(id: string) {
    return useQuery<Agent>({
        queryKey: ['agents', id],
        queryFn: async () => (await api.get(`/agents/${id}`)).data,
        enabled: !!id,
    })
}

export function useCreateAgent() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: async (prompt: string) =>
            (await api.post('/agents', { prompt })).data,
        onSuccess: () => qc.invalidateQueries({ queryKey: ['agents'] }),
    })
}

export function useUpdateAgent(id: string) {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: async (data: Partial<Agent>) =>
            (await api.patch(`/agents/${id}`, data)).data,
        onSuccess: () => qc.invalidateQueries({ queryKey: ['agents', id] }),
    })
}

export function usePublishAgent(id: string) {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: async () => (await api.post(`/agents/${id}/publish`)).data,
        onSuccess: () => qc.invalidateQueries({ queryKey: ['agents', id] }),
    })
}

export function usePauseAgent(id: string) {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: async () => (await api.post(`/agents/${id}/pause`)).data,
        onSuccess: () => qc.invalidateQueries({ queryKey: ['agents', id] }),
    })
}

export function useRunAgent(id: string) {
    return useMutation({
        mutationFn: async (message: string) =>
            (await api.post(`/run/${id}`, { message })).data,
    })
}
