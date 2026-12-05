import { currentUser } from '@clerk/nextjs/server';

import {
  getUserByExternalId,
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

  let dbUser = await getUserByExternalId(clerkUser.id, { includeStream: true });

  if (!dbUser || !dbUser.stream) {
    await upsertUserFromClerk({
      id: clerkUser.id,
      imageUrl: clerkUser.imageUrl,
      username: clerkUser.username,
    });

    dbUser = await getUserByExternalId(clerkUser.id, { includeStream: true });
  }

  if (!dbUser) {
    if (options?.throwIfNotFound) throw new Error("You're not logged in.");
    return null as GetUserResult<T>;
  }

  const { stream, ...user } = dbUser;
  return (
    options?.includeStream ? { ...user, stream } : user
  ) as GetUserResult<T>;
};
