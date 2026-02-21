<script setup lang="ts">
import { ref, onMounted } from 'vue';

const data = ref<string | null>(null);
const error = ref<string | null>(null);
const loading = ref(true);

const props = defineProps<{ loadFn: () => Promise<string> }>();

onMounted(async () => {
  try {
    data.value = await props.loadFn();
  } catch (err: unknown) {
    error.value = err instanceof Error ? err.message : String(err);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="async-loader">
    <div v-if="loading" data-testid="loading">Loading...</div>
    <div v-else-if="error" data-testid="error">Error: {{ error }}</div>
    <div v-else data-testid="data">{{ data }}</div>
  </div>
</template>
