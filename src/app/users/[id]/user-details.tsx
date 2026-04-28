"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { deleteUser, updateUser, type User } from "@/lib/jsonplaceholder";

type UserDetailsProps = {
  initialUser: User;
};

export default function UserDetails({ initialUser }: UserDetailsProps) {
  const router = useRouter();
  const [user, setUser] = useState(initialUser);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(initialUser.name);
  const [email, setEmail] = useState(initialUser.email);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setError("");

    try {
      const updatedUser = await updateUser(user.id, { name, email });
      setUser((currentUser) => ({
        ...currentUser,
        ...updatedUser,
        id: currentUser.id,
        name: updatedUser.name ?? name,
        email: updatedUser.email ?? email,
      }));
      setIsEditing(false);
    } catch {
      setError("Could not update the user. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    setIsDeleting(true);
    setError("");

    try {
      await deleteUser(user.id);
      router.push("/users");
      router.refresh();
    } catch {
      setError("Could not delete the user. Please try again.");
      setIsDeleting(false);
    }
  }

  function startEditing() {
    setName(user.name);
    setEmail(user.email);
    setError("");
    setIsEditing(true);
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-cyan-700">
              User #{user.id}
            </p>
            <h1 className="mt-2 text-3xl font-semibold">{user.name}</h1>
            <p className="mt-2 text-slate-600">{user.email}</p>
          </div>

          <div className="flex gap-3">
            <button
              className="inline-flex h-10 items-center justify-center rounded-md border border-slate-300 px-4 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isDeleting || isSaving}
              onClick={startEditing}
              type="button"
            >
              Update
            </button>
            <button
              className="inline-flex h-10 items-center justify-center rounded-md bg-red-600 px-4 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isDeleting || isSaving}
              onClick={handleDelete}
              type="button"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>

        {error ? (
          <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        {isEditing ? (
          <form
            className="grid gap-4 border-t border-slate-200 pt-6"
            onSubmit={handleUpdate}
          >
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Name
              <input
                className="h-11 rounded-md border border-slate-300 px-3 text-base text-slate-950 outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
                disabled={isSaving}
                onChange={(event) => setName(event.target.value)}
                required
                type="text"
                value={name}
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Email
              <input
                className="h-11 rounded-md border border-slate-300 px-3 text-base text-slate-950 outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
                disabled={isSaving}
                onChange={(event) => setEmail(event.target.value)}
                required
                type="email"
                value={email}
              />
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                className="inline-flex h-10 items-center justify-center rounded-md bg-cyan-700 px-4 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isSaving}
                type="submit"
              >
                {isSaving ? "Saving..." : "Save changes"}
              </button>
              <button
                className="inline-flex h-10 items-center justify-center rounded-md border border-slate-300 px-4 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isSaving}
                onClick={() => setIsEditing(false)}
                type="button"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : null}
      </div>
    </section>
  );
}
