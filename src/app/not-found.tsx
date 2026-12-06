import Link from "next/link";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center pb-nav">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-50 text-ios-blue">
        <FileQuestion className="h-8 w-8" />
      </div>
      <h1 className="text-xl font-bold text-slate-900">No encontrado</h1>
      <p className="mt-1 text-sm text-slate-500">
        Lo que buscas no existe o fue eliminado.
      </p>
      <Link
        href="/"
        className="mt-5 inline-flex h-11 items-center rounded-2xl bg-ios-blue px-5 text-sm font-semibold text-white"
      >
        Ir al inicio
      </Link>
    </main>
  );
}
