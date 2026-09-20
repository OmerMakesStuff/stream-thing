import type { PropsWithChildren } from 'react';

const DashboardSettingsLayout = ({ children }: PropsWithChildren) => (
  <main className='mx-auto min-h-[calc(100%-4rem)] max-w-7xl p-4 md:ps-24 lg:ps-84'>
    {children}
  </main>
);

export default DashboardSettingsLayout;
