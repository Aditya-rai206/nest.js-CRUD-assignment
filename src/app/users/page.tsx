import Link from "next/link";
import { getUsers } from "@/lib/jsonplaceholder";

export const metadata = {
  title: "Users",
};

export default async function UsersPage() {
  let users;

  try {
    users = await getUsers();
  } catch {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 text-slate-950">
        <div className="max-w-md rounded-lg border border-red-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-semibold">Unable to load users</h1>
          <p className="mt-3 text-slate-600">
            The users list could not be fetched. Please try again later.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-950">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <p className="text-sm font-medium uppercase tracking-wide text-cyan-700">
            JSONPlaceholder
          </p>
          <h1 className="text-3xl font-semibold">Users</h1>
          <p className="max-w-2xl text-slate-600">
            Browse users from JSONPlaceholder and open a user to update or
            delete them.
          </p>
        </header>

        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-slate-200 bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 sm:grid-cols-[1fr_1fr_auto]">
            <span>Name</span>
            <span className="hidden sm:block">Email</span>
            <span>Action</span>
          </div>

          <ul className="divide-y divide-slate-200">
            {users.map((user) => (
              <li
                className="grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-4 sm:grid-cols-[1fr_1fr_auto]"
                key={user.id}
              >
                <div>
                  <p className="font-medium text-slate-950">{user.name}</p>
                  <p className="mt-1 text-sm text-slate-600 sm:hidden">
                    {user.email}
                  </p>
                </div>
                <p className="hidden text-slate-600 sm:block">{user.email}</p>
                <Link
                  className="inline-flex h-10 items-center justify-center rounded-md bg-cyan-700 px-4 text-sm font-semibold text-white transition hover:bg-cyan-800"
                  href={`/users/${user.id}`}
                >
                  View
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
