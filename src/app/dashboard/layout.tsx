import type { PropsWithChildren } from 'react';

import { Header } from '@/components/layout/header';

import { DashboardSidebar } from './sidebar';

const DashboardLayout = ({ children }: PropsWithChildren) => (
  <>
    <Header />
    <DashboardSidebar />
    {children}
  </>
);

export default DashboardLayout;
