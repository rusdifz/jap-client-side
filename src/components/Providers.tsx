'use client';

import { Provider } from 'react-redux';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import store from '@/redux/store';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      {children}
      <Analytics />
      <SpeedInsights />
    </Provider>
  );
}
