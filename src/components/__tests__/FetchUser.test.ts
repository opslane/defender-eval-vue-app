import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import FetchUser from '../FetchUser.vue';

describe('FetchUser', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders user on successful fetch', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ id: '1', name: 'Alice', profile: null }),
    }));

    const wrapper = mount(FetchUser, { props: { userId: '1' } });

    await flushPromises();

    expect(wrapper.find('[data-testid="user"]').text()).toBe('Alice');
    expect(wrapper.find('[data-testid="error"]').exists()).toBe(false);
  });

  it('handles HTTP error response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    }));

    const wrapper = mount(FetchUser, { props: { userId: '1' } });

    await flushPromises();

    expect(wrapper.find('[data-testid="error"]').text()).toBe('HTTP 500');
    expect(wrapper.find('[data-testid="user"]').exists()).toBe(false);
  });
});
