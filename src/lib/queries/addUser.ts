import { db } from '@/db';
import { usersTable } from '@/db/schema';
import type { KindeUserBase } from '@kinde-oss/kinde-auth-nextjs';

/** @TODO prefer web hooks to avoid extra queries */
export default async function addUser(
  user: Pick<KindeUserBase, 'id' | 'username' | 'email'>,
) {
  await db
    .insert(usersTable)
    .values({
      id: user.id,
      name: user.username,
      email: user.email,
    })
    .onConflictDoNothing();
}
