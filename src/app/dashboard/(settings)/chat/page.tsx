import {
  SettingsPageTitle,
  SettingsSection,
} from '@/components/layout/settings';
import { getCurrentUser } from '@/queries/auth';

import { SwitchSettingsItem } from '../settings-item';

const DashboardChatPage = async () => {
  const { stream } = await getCurrentUser({
    includeStream: true,
    throwIfNotFound: true,
  });
  if (!stream) throw new Error("You don't have a stream.");

  return (
    <>
      <SettingsPageTitle>Chat settings</SettingsPageTitle>
      <SettingsSection>
        <SwitchSettingsItem
          field='isChatEnabled'
          title='Enable chat'
          description="Allow users to send messages in your stream's chat."
          checked={stream.isChatEnabled}
        />
        <SwitchSettingsItem
          field='isChatDisabledOffline'
          title='Disable offline chat'
          description="Only allow users to send messages in chat when you're live."
          checked={stream.isChatDisabledOffline}
          disabled={!stream.isChatEnabled}
        />
        <SwitchSettingsItem
          field='isChatDelayed'
          title='Slow mode'
          description='Only allow users to send messages in chat every 3 seconds.'
          checked={stream.isChatDelayed}
          disabled={!stream.isChatEnabled}
        />
        <SwitchSettingsItem
          field='isChatFollowersOnly'
          title='Follower only chat'
          description='Only allow users who follow you to send messages in chat.'
          checked={stream.isChatFollowersOnly}
          disabled={!stream.isChatEnabled}
        />
      </SettingsSection>
    </>
  );
};

export default DashboardChatPage;
