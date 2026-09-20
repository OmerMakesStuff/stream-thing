'use client';

import { type ComponentProps, Suspense } from 'react';
import { usePathname } from 'next/navigation';
import {
  KeyRoundIcon,
  type LucideIcon,
  MessageCircleIcon,
  RadioIcon,
  UsersRoundIcon,
} from 'lucide-react';

import { Skeleton } from '@/components/ui/skeleton';
import {
  Sidebar,
  SidebarListItem,
  SidebarListItemIcon,
  SidebarListItemText,
  SidebarSkeletonBase,
} from '@/components/layout/Sidebar';

const sidebarItems = [
  { label: 'Stream', href: '/dashboard', icon: RadioIcon },
  { label: 'Keys', href: '/dashboard/keys', icon: KeyRoundIcon },
  { label: 'Chat', href: '/dashboard/chat', icon: MessageCircleIcon },
  { label: 'Community', href: '/dashboard/community', icon: UsersRoundIcon },
] as const satisfies { label: string; href: `/${string}`; icon: LucideIcon }[];

export const DashboardSidebar = () => {
  const skeleton = <DashboardSidebarSkeleton className='hidden md:flex' />;
  return (
    <Suspense fallback={skeleton}>
      <Sidebar
        className='h-16 w-full pt-1 md:h-full md:w-20 md:flex-col'
        skeleton={skeleton}
      >
        <DashboardSidebarItems />
      </Sidebar>
    </Suspense>
  );
};

export const DashboardSidebarSkeleton = (
  props: ComponentProps<typeof SidebarSkeletonBase>
) => (
  <SidebarSkeletonBase {...props}>
    <ul className='flex w-full grow flex-col gap-px lg:w-full'>
      {[...Array(4).keys()].map(key => (
        <li
          key={key}
          className='inline-flex h-16 flex-row items-center justify-start gap-2 px-4 lg:h-10'
        >
          <Skeleton className='size-8 rounded-full' />
          <Skeleton className='hidden h-5 grow lg:block' />
        </li>
      ))}
    </ul>
  </SidebarSkeletonBase>
);

export const DashboardSidebarItems = () => {
  const pathname = usePathname();

  return (
    <ul className='grid w-full grow grid-cols-4 flex-row gap-px md:flex md:flex-col lg:w-full [&>li>*]:w-full'>
      {sidebarItems.map(({ label, href, icon: Icon }) => (
        <SidebarListItem key={href} href={href} active={pathname === href}>
          <SidebarListItemIcon>
            <Icon />
          </SidebarListItemIcon>
          <SidebarListItemText>{label}</SidebarListItemText>
        </SidebarListItem>
      ))}
    </ul>
  );
};
