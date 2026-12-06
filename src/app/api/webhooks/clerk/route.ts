import type { NextRequest } from 'next/server';
import { verifyWebhook } from '@clerk/nextjs/webhooks';

import { getUserByExternalId, upsertUserFromClerk } from '@/queries/users';
import { db } from '@/lib/db';
import { resetIngresses } from '@/lib/ingress';

export const POST = async (req: NextRequest) => {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET)
    throw new Error(
      'Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env.'
    );

  let evt;

  try {
    evt = await verifyWebhook(req, { signingSecret: WEBHOOK_SECRET });
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return new Response('An error occurred', { status: 400 });
  }

  switch (evt.type) {
    case 'user.created': {
      if (!evt.data.username)
        return new Response('A username is required', { status: 400 });

      await upsertUserFromClerk({
        id: evt.data.id,
        imageUrl: evt.data.image_url,
        username: evt.data.username,
      });
      break;
    }

    case 'user.updated': {
      if (!evt.data.username)
        return new Response('A username is required', { status: 400 });

      await upsertUserFromClerk({
        id: evt.data.id,
        imageUrl: evt.data.image_url,
        username: evt.data.username,
      });
      break;
    }

    case 'user.deleted': {
      if (!evt.data.id)
        return new Response('A user ID is required', { status: 400 });

      const user = await getUserByExternalId(evt.data.id);
      // Keep user ID available if LiveKit cleanup fails and Clerk retries
      if (user) await resetIngresses(user.id);

      await db.user.deleteMany({
        where: { externalUserId: evt.data.id },
      });
      break;
    }
  }

  return new Response('', { status: 200 });
};
