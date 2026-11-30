<script setup>
import BrushFlowWorkbench from './BrushFlowWorkbench.vue'
import UploadLedger from './UploadLedger.vue'

defineProps({
  api: { type: Object, default: () => ({}) },
  navKey: { type: String, default: 'main' },
  pluginId: { type: String, default: 'Brush2Pan' },
})

defineEmits(['action'])
</script>

<template>
  <UploadLedger v-if="navKey === 'ledger'" :api="api" :plugin-id="pluginId" />
  <BrushFlowWorkbench v-else :api="api" :plugin-id="pluginId" @action="$emit('action')" />
</template>
