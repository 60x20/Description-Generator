import addUser from '@/lib/queries/addUser';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  if (!user) redirect('/api/auth/login');

  await addUser(user);

  return (
    <div className="p-2">
      <h1 className="text-center text-xl">
        Welcome To Your Dashboard <b>{user.given_name}</b>
      </h1>
    </div>
  );
}
