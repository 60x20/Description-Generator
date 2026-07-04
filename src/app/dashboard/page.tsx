import addUser from '@/lib/queries/addUser';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';

export default async function Dashboard() {
  const { getUser } = getKindeServerSession();
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  const user = (await getUser())!;
  await addUser(user);

  return <h1>Welcome, To Your Dashboard {user.given_name}</h1>;
}
