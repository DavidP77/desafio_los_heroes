import { useCountersStore } from '@/stores/counters'

export default defineNuxtPlugin(() => {
  const store = useCountersStore()
  const LS_KEY = 'contadores:list'
  const SS_KEY = 'contadores:prefs'

  try {
    const raw = localStorage.getItem(LS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) store.load(parsed)
    }
  } catch(e){ console.warn('No se pudo cargar localStorage', e) }

  try {
    const prefs = JSON.parse(sessionStorage.getItem(SS_KEY) || '{}')
    if (prefs.sortBy) store.setSort({ by: prefs.sortBy, dir: prefs.sortDir || 'asc' })
    if (typeof prefs.filterValue === 'number' || prefs.filterType) {
      store.setFilter({ type: prefs.filterType || null, value: typeof prefs.filterValue === 'number' ? prefs.filterValue : null })
    }
    if (typeof prefs.search === 'string') store.setSearch(prefs.search)
  } catch(e){ console.warn('No se pudo cargar sessionStorage', e) }

  watch(() => store.counters, (val) => {
    localStorage.setItem(LS_KEY, JSON.stringify(val))
  }, { deep: true })

  watch(() => ({ sort: store.sort, filter: store.filter, search: store.search }), (prefs:any) => {
    sessionStorage.setItem(SS_KEY, JSON.stringify({
      sortBy: prefs.sort.by, sortDir: prefs.sort.dir,
      filterType: prefs.filter.type, filterValue: prefs.filter.value,
      search: prefs.search
    }))
  }, { deep: true })
})
