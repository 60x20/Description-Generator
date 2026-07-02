import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';

export default async function Dashboard() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  return <h1>Welcome, To Your Dashboard {user?.given_name}</h1>;
}
