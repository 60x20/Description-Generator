'use server';

import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';
import removeDbField, {
  type RemoveDbFieldParams,
} from '../queries/removeDbField';

export default async function removeFieldFromDbAction(
  params: Omit<RemoveDbFieldParams, 'userId'>,
) {
  const { isAuthenticated, getUser } = getKindeServerSession();
  if (!(await isAuthenticated())) throw new Error('Unauthorized');

  const { id } = (await getUser())!;

  try {
    await removeDbField({ ...params, userId: id });
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false };
  }
}
