<template>
  <Transition name="fade">
    <div class="modal-backdrop" @click.self="$emit('close')">
      <div class="modal">
        <h3 style="margin-top:0;">Nuevo contador</h3>
        <div class="row" style="margin-top:8px;">
          <input class="input" v-model="name" placeholder="Nombre (máx. 20)" maxlength="20" />
        </div>
        <div class="helper" style="margin-top:6px;">
          • No se permite nombre vacío • Máx. 20 caracteres • Valor inicial 0
        </div>
        <div class="row" style="justify-content:flex-end; margin-top:12px;">
          <button class="btn btn--ghost" @click="$emit('close')">Cancelar</button>
          <button class="btn btn--primary" :disabled="!canAdd || isMax" @click="confirm">Agregar</button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { useCountersStore } from '@/stores/counters'
import { storeToRefs } from 'pinia'
const store = useCountersStore()
const { isMax } = storeToRefs(store)
const name = ref('')
const canAdd = computed(() => name.value.trim().length > 0 && name.value.trim().length <= 20)
const emit = defineEmits(['close'])
function confirm(){
  try{
    store.addCounter({ name: name.value })
    name.value = ''
    emit('close')
  }catch(e:any){
    alert(e?.message ?? 'No se pudo crear el contador')
  }
}
</script>
