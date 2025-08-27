<template>
  <div class="card">
    <div class="row">
      <strong style="margin-right:8px;">Buscar</strong>
      <input class="input" :value="q" @input="onInput" maxlength="20" placeholder="Nombre..." />
      <span class="helper">Trabaja junto al filtro</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCountersStore } from '@/stores/counters'
const store = useCountersStore()
const q = computed(() => store.search)
function onInput(e: Event){ store.setSearch((e.target as HTMLInputElement).value) }
</script>
