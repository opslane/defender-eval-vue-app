import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import WatcherBug from '../WatcherBug.vue';
import { nextTick } from 'vue';

describe('WatcherBug', () => {
  it('increments count', async () => {
    const wrapper = mount(WatcherBug);

    expect(wrapper.find('[data-testid="count"]').text()).toBe('0');

    await wrapper.find('[data-testid="increment"]').trigger('click');
    expect(wrapper.find('[data-testid="count"]').text()).toBe('1');
  });

  it('shows message when count exceeds limit', async () => {
    const wrapper = mount(WatcherBug);

    // Click increment 11 times to go past 10
    for (let i = 0; i < 11; i++) {
      await wrapper.find('[data-testid="increment"]').trigger('click');
    }

    await nextTick();

    expect(wrapper.find('[data-testid="count"]').text()).toBe('11');
    expect(wrapper.find('[data-testid="message"]').text()).toBe('Count exceeds limit');
  });
});
