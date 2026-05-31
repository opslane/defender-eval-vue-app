import { createApp } from 'vue';
import { init, defenderVuePlugin } from '@defender-dev/sdk';
import App from './App.vue';

init({
  apiKey: import.meta.env.VITE_DEFENDER_API_KEY,
  release: import.meta.env.VITE_DEFENDER_RELEASE,
});

const app = createApp(App);
app.use(defenderVuePlugin);
app.mount('#app');
