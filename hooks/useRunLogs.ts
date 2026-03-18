import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { RunLog } from '@/types'

export function useRunLogs(agentId: string) {
    return useQuery<RunLog[]>({
        queryKey: ['runlogs', agentId],
        queryFn: async () => (await api.get(`/run/${agentId}/logs`)).data,
        enabled: !!agentId,
        refetchInterval: 5000, // poll every 5s for live monitoring
    })
}
