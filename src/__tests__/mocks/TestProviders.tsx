import { MockedProvider } from '@apollo/client/testing/react';
import React from 'react';

import { ChainProvider } from '@/context/ChainContext';

export function TestProviders({ children }: { children: React.ReactNode }) {
  return (
    <MockedProvider mocks={[]}>
      <ChainProvider>{children}</ChainProvider>
    </MockedProvider>
  );
}
