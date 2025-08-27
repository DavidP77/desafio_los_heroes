<template>
  <div class="card">
    <div class="row">
      <strong style="margin-right:8px;">Filtrar</strong>
      <select class="select" v-model="type">
        <option :value="null">Sin filtro</option>
        <option value="gt">Mayores a</option>
        <option value="lt">Menores a</option>
      </select>
      <input class="input" type="number" min="0" max="20" v-model.number="value" placeholder="x (0-20)" />
      <button class="btn btn--ghost" @click="apply">Aplicar</button>
      <button class="btn" @click="store.clearFilters()">Borrar filtros</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCountersStore } from '@/stores/counters'
import { storeToRefs } from 'pinia'
const store = useCountersStore()
const { filter } = storeToRefs(store)
const type = ref(filter.value.type as any)
const value = ref(filter.value.value as any)
function apply(){
  const v = typeof value.value === 'number' ? Math.max(0, Math.min(20, value.value)) : null
  store.setFilter({ type: type.value, value: v })
}
</script>
