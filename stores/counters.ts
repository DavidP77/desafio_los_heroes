import { v4 as uuidv4 } from 'uuid'
import { defineStore } from 'pinia'

export const useCountersStore = defineStore('counters', {
  state: () => ({
    counters: [] as Array<{ id:string, name:string, value:number, createdAt:number }>,
    sort: { by: 'name' as 'name'|'value', dir: 'asc' as 'asc'|'desc' },
    filter: { type: null as null | 'gt' | 'lt', value: null as null | number },
    search: '' as string
  }),
  getters: {
    isMax: (s) => s.counters.length >= 20,
    totalSum: (s) => s.counters.reduce((acc,c) => acc + c.value, 0),
    filteredAndSorted: (s) => {
      let arr = [...s.counters]
      const q = s.search.trim().toLowerCase()
      if (q) arr = arr.filter(c => c.name.toLowerCase().includes(q))
      if (s.filter.type && typeof s.filter.value === 'number') {
        if (s.filter.type === 'gt') arr = arr.filter(c => c.value > s.filter.value!)
        if (s.filter.type === 'lt') arr = arr.filter(c => c.value < s.filter.value!)
      }
      const dir = s.sort.dir === 'desc' ? -1 : 1
      if (s.sort.by === 'name') arr.sort((a,b) => a.name.localeCompare(b.name) * dir)
      else arr.sort((a,b) => (a.value - b.value) * dir)
      return arr
    }
  },
  actions: {
    addCounter(payload: { name: string }){
      const clean = (payload?.name || '').trim()
      if (!clean) throw new Error('Nombre vacío')
      if (clean.length > 20) throw new Error('Nombre muy largo')
      if (this.counters.length >= 20) throw new Error('Límite de contadores')
      this.counters.push({ id: uuidv4(), name: clean, value: 0, createdAt: Date.now() })
    },
    removeCounter(id: string){ this.counters = this.counters.filter(c => c.id !== id) },
    increment(id: string){ const c = this.counters.find(x => x.id === id); if (c) c.value = Math.min(20, c.value + 1) },
    decrement(id: string){ const c = this.counters.find(x => x.id === id); if (c) c.value = Math.max(0, c.value - 1) },
    setSort(p: { by: 'name'|'value', dir: 'asc'|'desc' }){ this.sort = { by: p.by, dir: p.dir } },
    setFilter(p: { type: null|'gt'|'lt', value: number | null }){ this.filter = { type: p.type, value: p.value } },
    clearFilters(){ this.filter = { type: null, value: null }; this.search = '' },
    setSearch(q: string){ this.search = (q || '').toString() },
    load(list: any[]){ this.counters = Array.isArray(list) ? list : [] }
  }
})
