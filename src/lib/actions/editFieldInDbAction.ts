'use server';

import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';
import editDbField from '../queries/editDbField';
import type { AddDbFieldParams } from '../queries/addDbField';

export default async function editFieldInDbAction(
  params: Omit<AddDbFieldParams, 'userId'>,
) {
  const { isAuthenticated, getUser } = getKindeServerSession();
  if (!(await isAuthenticated())) throw new Error('Unauthorized');

  const { id } = (await getUser())!;

  try {
    await editDbField({ ...params, userId: id } as AddDbFieldParams);
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false };
  }
}
