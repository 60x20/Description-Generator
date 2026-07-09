import addUser from '@/lib/queries/addUser';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';

export default async function Dashboard() {
  const { getUser } = getKindeServerSession();
  const user = (await getUser())!;
  await addUser(user);

  return <h1>Welcome, To Your Dashboard {user.given_name}</h1>;
}
