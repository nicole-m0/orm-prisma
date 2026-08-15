import prisma from "@/lib/prisma";

export default async function Home() {
  const users = await prisma.user.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <main className="min-h-screen bg-slate-50 p-8 text-slate-900">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-violet-600">
          Next.js + Prisma
        </p>
        <h1 className="text-3xl font-bold">Projeto pronto</h1>
        <p className="mt-3 text-slate-600">
          Este app já está conectado ao Prisma com SQLite e mostra os usuários cadastrados.
        </p>

        <div className="mt-8">
          <h2 className="text-lg font-semibold">Usuários</h2>
          {users.length === 0 ? (
            <p className="mt-3 text-slate-500">Nenhum usuário cadastrado ainda.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {users.map((user) => (
                <li key={user.id} className="rounded-lg bg-slate-100 px-4 py-2">
                  <div className="font-medium">{user.name ?? "Usuário sem nome"}</div>
                  <div className="text-sm text-slate-500">{user.email}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}
