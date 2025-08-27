<template>
  <div>
    <TransitionGroup name="list" tag="div" style="position:relative; min-height: 20px;">
      <div v-for="c in items" :key="c.id" class="counter">
        <div class="counter__name">{{ c.name }}</div>
        <div class="counter__value">{{ c.value }}</div>
        <div class="counter__actions">
          <button class="btn" :disabled="c.value <= 0" @click="store.decrement(c.id)">−</button>
          <button class="btn" :disabled="c.value >= 20" @click="store.increment(c.id)">+</button>
        </div>
        <div class="counter__actions">
          <button class="btn btn--danger" title="Eliminar" @click="store.removeCounter(c.id)">🗑</button>
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { useCountersStore } from '@/stores/counters'
import { storeToRefs } from 'pinia'
const store = useCountersStore()
const { filteredAndSorted: items } = storeToRefs(store)
</script>
