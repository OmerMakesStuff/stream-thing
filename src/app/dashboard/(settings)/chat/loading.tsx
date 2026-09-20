import { Skeleton } from '@/components/ui/skeleton';
import { SettingsSection } from '@/components/layout/settings';

import { SettingsItemSkeleton } from '../settings-item';

const DashboardChatLoading = () => (
  <>
    <Skeleton className='mt-[calc(1lh-1em)] mb-4 h-em w-60 text-3xl' />
    <SettingsSection>
      {[...Array(4).keys()].map(key => (
        <SettingsItemSkeleton key={key} withDescription />
      ))}
    </SettingsSection>
  </>
);

export default DashboardChatLoading;
