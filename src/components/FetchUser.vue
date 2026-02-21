<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { User } from '../types';

const user = ref<User | null>(null);
const error = ref<string | null>(null);

const props = defineProps<{ userId: string }>();

onMounted(async () => {
  try {
    const response = await fetch(`/api/users/${props.userId}`);
    if (!response.ok) {
      error.value = `HTTP ${response.status}`;
      return;
    }
    user.value = await response.json();
  } catch (err: unknown) {
    error.value = err instanceof Error ? err.message : String(err);
  }
});
</script>

<template>
  <div class="fetch-user">
    <div v-if="error" data-testid="error">{{ error }}</div>
    <div v-else-if="user" data-testid="user">{{ user.name }}</div>
    <div v-else data-testid="loading">Loading...</div>
  </div>
</template>
