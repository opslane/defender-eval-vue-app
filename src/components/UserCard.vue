<script setup lang="ts">
import type { User } from '../types';

defineProps<{ user: User }>();
</script>

<template>
  <div class="user-card">
    <h2>{{ user.profile?.name ?? 'No profile' }}</h2>
    <p>{{ user.profile?.email ?? '' }}</p>
  </div>
</template>
