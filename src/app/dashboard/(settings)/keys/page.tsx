import {
  SettingsPageTitle,
  SettingsRow,
  SettingsSection,
  SettingsSectionTitle,
} from '@/components/layout/settings';
import { getCurrentUser } from '@/queries/auth';
import { getStreamByUserId } from '@/queries/stream';

import { ConnectionDialog } from './connection-dialog';
import { DeleteConnectionDialog } from './delete-connection-dialog';
import { InputSettingsItem } from '../settings-item';

const DashboardKeysPage = async () => {
  const currentUser = await getCurrentUser({
      throwIfNotFound: true,
    }),
    stream = await getStreamByUserId(currentUser.id);
  if (!stream) throw new Error("You don't have a stream.");

  return (
    <>
      <SettingsPageTitle>Keys</SettingsPageTitle>
      {stream.ingressId ? (
        <>
          <SettingsSectionTitle>Connection details</SettingsSectionTitle>
          <SettingsSection>
            <InputSettingsItem
              field='serverUrl'
              title='Server URL'
              placeholder='Server URL'
              value={stream.serverUrl || ''}
              disabled
              canCopy
            />
            <InputSettingsItem
              field='streamKey'
              title='Stream key'
              placeholder='Stream key'
              value={stream.streamKey || ''}
              disabled
              secret
              canCopy
            />
          </SettingsSection>

          <SettingsSectionTitle>Connection options</SettingsSectionTitle>
          <SettingsSection>
            <SettingsRow
              title='Reset connection'
              titleId='reset-connection'
              description="Change your connection's protocol and reset your stream key."
              descriptionId='reset-connection-description'
            >
              <ConnectionDialog isReset />
            </SettingsRow>
            <SettingsRow
              title='Delete connection'
              titleId='delete-connection'
              description='Delete your current connection, invalidating your stream key.'
              descriptionId='delete-connection-description'
            >
              <DeleteConnectionDialog />
            </SettingsRow>
          </SettingsSection>
        </>
      ) : (
        <>
          <p className='mb-2'>You haven&apos;t generated a connection yet.</p>
          <ConnectionDialog />
        </>
      )}
    </>
  );
};

export default DashboardKeysPage;
