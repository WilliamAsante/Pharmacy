/**
 * dataHooks.ts
 * 
 * React hooks that replace the old Supabase hooks.
 * They read from the localStorage-based dataStore and re-render on changes.
 */

import { useState, useEffect, useCallback } from "react"
import {
    getAll, getSingle, insert, updateById, removeById, subscribe,
    type Product, type Article, type RefillRequest, type Staff, type Service, type SiteSettings, type PharmacistQuery
} from "./dataStore"

type StoreCollection = "products" | "articles" | "refill_requests" | "staff" | "services" | "site_settings" | "pharmacist_queries"

// ─── Generic Query Hook ──────────────────────────────────────────────

export function useSupabaseQuery<T = any>(collection: StoreCollection) {
    const [data, setData] = useState<T[]>(() => getAll<T>(collection))
    const isLoading = false

    const refetch = useCallback(() => {
        setData(getAll<T>(collection))
    }, [collection])

    useEffect(() => {
        refetch()
        const unsub = subscribe(collection, refetch)
        return unsub
    }, [collection, refetch])

    return { data, isLoading, refetch }
}

// ─── Generic Mutation Hook ───────────────────────────────────────────

export function useSupabaseMutation(collection: StoreCollection) {
    const insertFn = useCallback(async (item: any) => {
        try {
            insert(collection, item)
            return { error: null }
        } catch (e: any) {
            return { error: e.message }
        }
    }, [collection])

    const updateFn = useCallback(async (id: number, updates: any) => {
        try {
            updateById(collection, id, updates)
            return { error: null }
        } catch (e: any) {
            return { error: e.message }
        }
    }, [collection])

    const removeFn = useCallback(async (id: number) => {
        try {
            removeById(collection, id)
            return { error: null }
        } catch (e: any) {
            return { error: e.message }
        }
    }, [collection])

    return { insert: insertFn, update: updateFn, remove: removeFn }
}

// ─── Typed Collection Hooks ──────────────────────────────────────────

export function useProducts() {
    return useSupabaseQuery<Product>("products")
}

export function useArticles() {
    return useSupabaseQuery<Article>("articles")
}

export function useRefillRequests() {
    return useSupabaseQuery<RefillRequest>("refill_requests")
}

export function useStaff() {
    return useSupabaseQuery<Staff>("staff")
}

export function useServices() {
    return useSupabaseQuery<Service>("services")
}

export function useSiteSettings() {
    const [data, setData] = useState<SiteSettings | null>(() => getSingle<SiteSettings>("site_settings"))
    const isLoading = false

    const refetch = useCallback(() => {
        setData(getSingle<SiteSettings>("site_settings"))
    }, [])

    useEffect(() => {
        refetch()
        const unsub = subscribe("site_settings", refetch)
        return unsub
    }, [refetch])

    return { data, isLoading, refetch }
}

export function usePharmacistQueries() {
    return useSupabaseQuery<PharmacistQuery>("pharmacist_queries")
}
