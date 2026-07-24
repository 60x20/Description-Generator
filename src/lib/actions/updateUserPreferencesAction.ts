'use server';

import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';
import updateUserPreferences, {
  type UpdateUserPreferencesParams,
} from '../queries/updateUserPreferences';

export default async function updateUserPreferencesAction(
  params: Omit<UpdateUserPreferencesParams, 'userId'>,
) {
  const { isAuthenticated, getUser } = getKindeServerSession();
  if (!(await isAuthenticated())) throw new Error('Unauthorized');

  const { id } = (await getUser())!;

  try {
    await updateUserPreferences({ ...params, userId: id });
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false };
  }
}
