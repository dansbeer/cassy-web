import { useState } from "react";

import { BrandIcon } from "../components/icons";

type LoginPageProps = {
  onSignIn: (credentials: { username: string; password: string }) => void;
  isLoading?: boolean;
  error?: string | null;
};

export function LoginPage({
  onSignIn,
  isLoading = false,
  error,
}: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <section className="px-5 pb-8 pt-5">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#f5ffe8] via-[#d7f9bb] to-[#c0f372] p-6 text-cassy-ink shadow-[0_30px_80px_-42px_rgba(10,116,108,0.65)]">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/60 shadow-inner shadow-white/60">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cassy-primary to-cassy-accent p-1.5 text-white">
            <BrandIcon />
          </div>
        </div>
        <p className="font-display text-[2.25rem] leading-none">Cassy</p>
        <h1 className="mt-6 max-w-[12rem] text-[2rem] font-semibold leading-[1.05] tracking-[-0.04em]">
          Sign in to Cassy
        </h1>
        <p className="mt-4 max-w-[16rem] text-sm leading-6 text-cassy-ink/75">
          Masuk pakai username dan password JWT. Cassy akan menyimpan sesi aktif
          otomatis di device.
        </p>
        <div className="pointer-events-none absolute right-8 top-8 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
      </div>

      <div className="mt-8">
        <p className="text-3xl font-semibold tracking-[-0.04em] text-[#2c2f31]">
          Welcome back
        </p>
      </div>

      <form
        className="mt-7 space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          onSignIn({ username, password });
        }}
      >
        <label className="block">
          <span className="mb-3 block text-sm font-semibold text-cassy-ink">
            Username
          </span>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="h-14 w-full rounded-2xl border border-white bg-white px-4 text-[15px] text-cassy-ink outline-none ring-0 placeholder:text-[#a7afb7] shadow-[0_14px_30px_-26px_rgba(35,58,90,0.65)] transition focus:border-cassy-primary/30 focus:shadow-[0_24px_60px_-30px_rgba(10,116,108,0.45)]"
          />
        </label>

        <label className="block">
          <span className="mb-3 block text-sm font-semibold text-cassy-ink">
            Password
          </span>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-14 w-full rounded-2xl border border-white bg-white px-4 text-[15px] text-cassy-ink outline-none ring-0 placeholder:text-[#a7afb7] shadow-[0_14px_30px_-26px_rgba(35,58,90,0.65)] transition focus:border-cassy-primary/30 focus:shadow-[0_24px_60px_-30px_rgba(10,116,108,0.45)]"
          />
        </label>

        {error ? (
          <div className="rounded-2xl border border-[#ffd9d9] bg-[#fff5f5] px-4 py-3 text-sm text-[#b14444]">
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isLoading}
          className="flex h-14 w-full items-center justify-center rounded-2xl bg-cassy-primary text-sm font-semibold text-white shadow-[0_24px_50px_-26px_rgba(10,116,108,0.95)] transition disabled:cursor-not-allowed disabled:opacity-70 active:scale-[0.99]"
        >
          {isLoading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      {/* <div className="mt-6 rounded-[1.6rem] border border-cassy-line bg-white/85 p-5 text-sm leading-6 text-cassy-muted shadow-[0_20px_50px_-38px_rgba(35,58,90,0.45)]">
        Setelah login sukses, app akan memanggil{" "}
        <span className="font-semibold text-cassy-ink">/api/users</span> untuk
        mencocokkan username dan menyimpan{" "}
        <span className="font-semibold text-cassy-ink">user_id</span> aktif
        secara lokal.
      </div> */}
    </section>
  );
}
