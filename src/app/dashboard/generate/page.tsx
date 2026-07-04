import getDbFields from '@/lib/queries/getDbFields';
import Generate from './_sections/Generate';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';
import parseAsFieldMatrix from './_lib/parseAsFieldMatrix';

export default async function () {
  const { getUser } = getKindeServerSession();
  const user = (await getUser())!;

  const dbFields = await getDbFields(user.id);

  return <Generate {...{ initialFieldMatrix: parseAsFieldMatrix(dbFields) }} />;
}
