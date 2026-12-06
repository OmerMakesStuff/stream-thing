import { db } from '@/lib/db';
import type { Prisma } from '@/generated/prisma/client';
import type { User, UserFollowerCount, UserStream } from '@/types';

export type GetUserOptions = {
  includeStream?: boolean;
  throwIfNotFound?: boolean;
};

export type GetUserResultStream<T extends GetUserOptions> =
  T['includeStream'] extends true ? UserStream : unknown;
export type GetUserResult<T extends GetUserOptions> =
  T['throwIfNotFound'] extends true
    ? User & UserFollowerCount & GetUserResultStream<T>
    : (User & UserFollowerCount & GetUserResultStream<T>) | null;

const findUser = (
  where: Prisma.UserWhereUniqueInput,
  includeStream?: boolean
) =>
  db.user.findUnique({
    where,
    include: {
      stream: !!includeStream && {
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

export const getUserById = async <T extends GetUserOptions>(
  id: string,
  options?: T
): Promise<GetUserResult<T>> => {
  const user = await findUser({ id }, options?.includeStream);
  if (!user && options?.throwIfNotFound)
    throw new Error(`User with ID '${id}' not found.`);
  return user as GetUserResult<T>;
};

export const getUserByExternalId = async <T extends GetUserOptions>(
  externalUserId: string,
  options?: T
): Promise<GetUserResult<T>> => {
  const user = await findUser({ externalUserId }, options?.includeStream);
  if (!user && options?.throwIfNotFound)
    throw new Error(`User with external ID '${externalUserId}' not found.`);
  return user as GetUserResult<T>;
};

export const getUserByUsername = async <T extends GetUserOptions>(
  username: string,
  options?: T
): Promise<GetUserResult<T>> => {
  const user = await findUser({ username }, options?.includeStream);
  if (!user && options?.throwIfNotFound)
    throw new Error(`User with username '${username}' not found.`);
  return user as GetUserResult<T>;
};

export const updateUserById = async (id: string, data: Partial<User>) =>
  await db.user.update({ where: { id }, data });

type ClerkUserData = { id: string; imageUrl: string; username: string };

export const upsertUserFromClerk = async ({
  id,
  imageUrl,
  username,
}: ClerkUserData) =>
  await db.$transaction(async tx => {
    // Keep relations out of this upsert to handle concurrent requests
    const user = await tx.user.upsert({
      where: { externalUserId: id },
      create: { externalUserId: id, imageUrl, username },
      update: { imageUrl, username },
    });

    await tx.stream.createMany({
      data: { userId: user.id, title: `${username}'s stream` },
      skipDuplicates: true,
    });

    return user;
  });
