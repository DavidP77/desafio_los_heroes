<template>
  <div>
    <div class="topbar">
      <div class="container">
        <Toolbar />
      </div>
    </div>
    <slot />
    <div class="bottombar">
      <div class="container bottombar__content">
        <div class="bottombar__sigma">Σ</div>
        <div class="bottombar__sum">{{ total }}</div>
        <button class="bottombar__btn" :disabled="isMax" @click="emitter.emit('open-add')">+ Agregar</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Toolbar from '@/components/Toolbar.vue'
import { storeToRefs } from 'pinia'
import { useCountersStore } from '@/stores/counters'
const store = useCountersStore()
const { isMax, totalSum } = storeToRefs(store)
const total = totalSum
const emitter = useNuxtApp().$emitter
</script>
