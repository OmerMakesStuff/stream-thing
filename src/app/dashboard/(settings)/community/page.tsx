import { SettingsPageTitle } from '@/components/layout/settings';
import { getBlockedUsers } from '@/queries/block';

import { columns } from './columns';
import { CommunityDataTable } from './data-table';

const DashboardCommunityPage = async () => {
  const blockedUsers = await getBlockedUsers();
  const formattedData = blockedUsers.map(
    ({ blockedUser: { id, imageUrl, username }, createdAt }) => ({
      id,
      imageUrl,
      username,
      createdAt,
    })
  );

  return (
    <>
      <SettingsPageTitle>Community</SettingsPageTitle>
      <CommunityDataTable columns={columns} data={formattedData} />
    </>
  );
};

export default DashboardCommunityPage;
