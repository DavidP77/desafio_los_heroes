<template>
  <div class="toolbar">
    <div class="toolbar__left">
      <select class="toolbar__select" v-model="by" title="Ordenar por">
        <option value="name">Nombre</option>
        <option value="value">Valor</option>
      </select>
      <select class="toolbar__select" v-model="dir" title="Dirección">
        <option value="asc">Asc</option>
        <option value="desc">Desc</option>
      </select>
    </div>
    <div class="toolbar__right">
      <button class="toolbar__square" title="Borrar filtros" @click="store.clearFilters()">⟲</button>
      <div class="toolbar__sum">
        Σ <span class="toolbar__sumbox">{{ total }}</span>
      </div>
      <button class="toolbar__btn" :disabled="isMax" @click="emitter.emit('open-add')">+ Agregar</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCountersStore } from '@/stores/counters'
import { storeToRefs } from 'pinia'
const store = useCountersStore()
const { isMax, sort, totalSum } = storeToRefs(store)
const by = computed({
  get: () => sort.value.by,
  set: (v: 'name'|'value') => store.setSort({ by: v, dir: sort.value.dir })
})
const dir = computed({
  get: () => sort.value.dir,
  set: (v: 'asc'|'desc') => store.setSort({ by: sort.value.by, dir: v })
})
const total = totalSum
const emitter = useNuxtApp().$emitter
</script>
