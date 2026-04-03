'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@kasirku.local');
  const [password, setPassword] = useState('Admin123!');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (response.ok) {
      router.push('/dashboard');
      return;
    }

    alert('Login gagal');
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4 dark:bg-slate-950">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4">
        <h1 className="text-xl font-semibold">Masuk ke Kasirku</h1>
        <input className="w-full rounded-lg border p-2" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input
          className="w-full rounded-lg border p-2"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full rounded-lg bg-brand-500 py-2 text-white">Login</button>
      </form>
    </main>
  );
}
