import getDbFieldsWithOptions from '@/lib/queries/getDbFields';
import Generate from './_sections/Generate';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';
import parseAsFieldMatrix from './_lib/parseAsFieldMatrix';
import { redirect } from 'next/navigation';

export default async function () {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  if (!user) redirect('/api/auth/login');

  const dbFieldsWithOptions = await getDbFieldsWithOptions(user.id);

  return (
    <Generate
      {...{
        initialFieldMatrix: parseAsFieldMatrix({ dbFieldsWithOptions }),
      }}
    />
  );
}
