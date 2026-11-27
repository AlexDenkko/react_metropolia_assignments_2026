import {useUserContext} from '../hooks/contextHooks';

const Profile = () => {
  const {user} = useUserContext();
  if (!user) return null;
  return (
    <section className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="mb-5 text-2xl font-bold">Profile</h1>
      <dl className="space-y-4">
        <div><dt className="text-sm font-medium text-slate-500">Username</dt><dd className="text-lg">{user.username}</dd></div>
        <div><dt className="text-sm font-medium text-slate-500">Email</dt><dd className="break-all text-lg">{user.email}</dd></div>
      </dl>
    </section>
  );
};

export default Profile;
