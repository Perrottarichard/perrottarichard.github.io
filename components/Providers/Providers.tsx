'use client';

import { MantineProvider } from '@mantine/core';
import { theme } from '@/theme';

type ProvidersProps = {
  children: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return (
    <MantineProvider forceColorScheme="dark" theme={theme}>
      {children}
    </MantineProvider>
  );
}
