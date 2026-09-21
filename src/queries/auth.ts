import { currentUser } from '@clerk/nextjs/server';

import { db } from '@/lib/db';

import {
  type GetUserOptions,
  type GetUserResult,
  upsertUserFromClerk,
} from './users';

export const getCurrentUser = async <T extends GetUserOptions>(
  options?: T
): Promise<GetUserResult<T>> => {
  const clerkUser = await currentUser();
  if (!clerkUser || !clerkUser.username) {
    if (options?.throwIfNotFound) throw new Error("You're not logged in.");
    return null as GetUserResult<T>;
  }

  let dbUser = await db.user.findUnique({
    where: { externalUserId: clerkUser.id },
    include: {
      stream: !!options?.includeStream && {
        select: {
          id: true,
          isChatDelayed: true,
          isChatDisabledOffline: true,
          isChatEnabled: true,
          isChatFollowersOnly: true,
          isLive: true,
          thumbnailUrl: true,
          title: true,
        },
      },
      _count: { select: { followedBy: true } },
    },
  });

  if (!dbUser || (options?.includeStream && !dbUser.stream)) {
    await upsertUserFromClerk({
      id: clerkUser.id,
      imageUrl: clerkUser.imageUrl,
      username: clerkUser.username,
    });

    dbUser = await db.user.findUnique({
      where: { externalUserId: clerkUser.id },
      include: {
        stream: !!options?.includeStream && {
          select: {
            id: true,
            isChatDelayed: true,
            isChatDisabledOffline: true,
            isChatEnabled: true,
            isChatFollowersOnly: true,
            isLive: true,
            thumbnailUrl: true,
            title: true,
          },
        },
        _count: { select: { followedBy: true } },
      },
    });
  }

  if (!dbUser && options?.throwIfNotFound)
    throw new Error("You're not logged in.");

  return dbUser as GetUserResult<T>;
};
