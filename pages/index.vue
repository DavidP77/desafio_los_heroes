<template>
  <div class="container" style="margin-top:12px; margin-bottom:80px;">
    <div class="row" style="gap:12px; margin-bottom:12px;">
      <FiltrarContadores class="col" />
      <BuscadorContadores class="col" />
    </div>

    <Transition name="fade" mode="out-in">
      <div v-if="!hasCounters" key="empty" class="card empty">
        <p>No hay contadores. Crea el primero con “+ Agregar”.</p>
        <button class="btn btn--primary" @click="openAdd">Crear contador</button>
      </div>
      <div v-else key="list" class="card card--list">
        <ListadorDeContadores />
      </div>
    </Transition>

    <ModalAgregarContador v-if="showAdd" @close="showAdd=false" />
  </div>
</template>

<script setup lang="ts">
import { useCountersStore } from '@/stores/counters'
import FiltrarContadores from '@/components/FiltrarContadores.vue'
import ListadorDeContadores from '@/components/ListadorDeContadores.vue'
import ModalAgregarContador from '@/components/ModalAgregarContador.vue'
import BuscadorContadores from '@/components/BuscadorContadores.vue'

const store = useCountersStore()
const hasCounters = computed(() => store.counters.length > 0)
const showAdd = ref(false)
const emitter = useNuxtApp().$emitter
onMounted(() => emitter.on('open-add', () => showAdd.value = true))
function openAdd(){ showAdd.value = true }
</script>
