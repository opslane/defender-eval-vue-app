<script setup lang="ts">
import { ref, watch } from 'vue';

const count = ref(0);
const message = ref('');

watch(count, (newVal) => {
  if (newVal > 10) {
    message.value = 'Count exceeds limit';
  } else if (newVal < 0) {
    message.value = 'Count is negative';
  } else {
    message.value = '';
  }
});

function increment() {
  count.value++;
}

function decrement() {
  count.value--;
}
</script>

<template>
  <div class="watcher-bug">
    <span data-testid="count">{{ count }}</span>
    <button data-testid="increment" @click="increment">+</button>
    <button data-testid="decrement" @click="decrement">-</button>
    <span v-if="message" data-testid="message">{{ message }}</span>
  </div>
</template>
