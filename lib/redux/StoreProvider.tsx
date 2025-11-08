/**
 * Redux Store Provider (Client Component)
 */

'use client';

import { Provider } from 'react-redux';
import { makeStore } from './store';

// Create store instance outside component to persist across renders
const store = makeStore();

export function StoreProvider({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
