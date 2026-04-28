import Link from "next/link";
import { notFound } from "next/navigation";
import { getUser } from "@/lib/jsonplaceholder";
import UserDetails from "./user-details";

type UserPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: UserPageProps) {
  const { id } = await params;
  const user = await getUser(id);

  return {
    title: user ? `${user.name} | Users` : "User Not Found",
  };
}

export default async function UserPage({ params }: UserPageProps) {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-950">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <Link
          className="text-sm font-semibold text-cyan-700 transition hover:text-cyan-900"
          href="/users"
        >
          Back to users
        </Link>
        <UserDetails initialUser={user} />
      </div>
    </main>
  );
}
