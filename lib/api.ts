import axios from 'axios'
import { supabase } from './supabase'

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL + '/api',
})

api.interceptors.request.use(async (config) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
        config.headers['X-User-Id'] = user.id
        config.headers['X-User-Email'] = user.email
    }
    return config
})
