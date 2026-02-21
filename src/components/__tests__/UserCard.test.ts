import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import UserCard from '../UserCard.vue';
import type { User } from '../../types';

describe('UserCard', () => {
  it('renders user name when profile exists', () => {
    const user: User = {
      id: '1',
      name: 'Alice',
      profile: { name: 'Alice Smith', email: 'alice@example.com' },
    };
    const wrapper = mount(UserCard, { props: { user } });
    expect(wrapper.find('h2').text()).toBe('Alice Smith');
    expect(wrapper.find('p').text()).toBe('alice@example.com');
  });

  it('handles null profile gracefully', () => {
    const user: User = {
      id: '2',
      name: 'Bob',
      profile: null,
    };
    const wrapper = mount(UserCard, { props: { user } });
    expect(wrapper.find('h2').text()).toBe('No profile');
    expect(wrapper.find('p').text()).toBe('');
  });
});
