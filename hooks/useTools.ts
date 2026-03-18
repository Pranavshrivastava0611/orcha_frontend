import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Tool } from '@/types'

export function useTools() {
    return useQuery<Tool[]>({
        queryKey: ['tools'],
        queryFn: async () => (await api.get('/tools')).data,
    })
}

export function useCreateHttpTool() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: async (data: Partial<Tool>) =>
            (await api.post('/tools/http', data)).data,
        onSuccess: () => qc.invalidateQueries({ queryKey: ['tools'] }),
    })
}

export function useCreateSandboxTool() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: async (data: Partial<Tool>) =>
            (await api.post('/tools/sandbox', data)).data,
        onSuccess: () => qc.invalidateQueries({ queryKey: ['tools'] }),
    })
}
