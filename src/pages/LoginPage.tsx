import { useState } from "react";

import { BrandIcon } from "../components/icons";

type LoginPageProps = {
  onSignIn: (credentials: { username: string; password: string }) => void;
  onRegister: () => void;
  isLoading?: boolean;
  error?: string | null;
};

export function LoginPage({
  onSignIn,
  onRegister,
  isLoading = false,
  error,
}: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <section
      className="flex h-screen items-center justify-center overflow-hidden px-5"
      style={{
        fontFamily:
          '"Lexend Deca", "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
      }}
    >
      <div className="relative h-[642px] w-[490px] overflow-hidden rounded-[2.4rem] bg-gradient-to-b from-[#eefbe1] via-[#d6f7b4] to-[#9bea49] p-7 text-cassy-ink shadow-[0_30px_70px_-45px_rgba(18,90,70,0.55)]">
        <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-white/35 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 -right-12 h-40 w-40 rounded-full bg-white/25 blur-3xl" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="flex h-50 w-50 items-center justify-center [&>img]:h-full [&>img]:w-full [&>img]:object-contain">
            <BrandIcon />
          </div>
          <p className="-mt-10 text-4xl font-bold text-[#151515]">Cassy</p>
        </div>

        <form
          className="relative z-10 mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            onSignIn({ username, password });
          }}
        >
          <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2f3b2c]">
            Username or Email
            <input
              type="text"
              placeholder="Enter Username or Email"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="mt-2 h-10 w-full rounded-lg border border-white/70 bg-white px-3 text-sm text-[#2f3b2c] outline-none placeholder:text-[#8aa38b] shadow-[0_12px_26px_-20px_rgba(50,90,70,0.6)] focus:border-[#6bd23c] hover:border-[#6bd23c]"
            />
          </label>

          <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2f3b2c]">
            Password
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 h-10 w-full rounded-lg border border-white/70 bg-white px-3 text-sm text-[#2f3b2c] outline-none placeholder:text-[#8aa38b] shadow-[0_12px_26px_-20px_rgba(50,90,70,0.6)] focus:border-[#6bd23c] hover:border-[#6bd23c]"
            />
          </label>

          {error ? (
            <div className="rounded-xl border border-[#ffd9d9] bg-[#fff5f5] px-3 py-2 text-xs text-[#b14444]">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 flex h-11 w-full items-center justify-center rounded-lg bg-[#0a8b2a] text-sm font-semibold text-white shadow-[0_16px_30px_-22px_rgba(16,80,30,0.75)] transition hover:bg-[#087621] disabled:cursor-not-allowed disabled:opacity-70 active:scale-[0.99]"
          >
            {isLoading ? "Signing in..." : "Login"}
          </button>
        </form>

        <div className="relative z-20 mt-3 flex flex-col items-center gap-5 pointer-events-auto">
          <button
            type="button"
            className="flex h-11 w-full items-center justify-center rounded-lg text-[6px] font-semibold leading-none text-[#1d3b1f] transition hover:text-[#132d16] hover:bg-[#a6de72] hover:shadow-[0_10px_20px_-12px_rgba(60,120,60,0.7)]"
            style={{ fontSize: "12px" }}
          >
            Forgot Password?
          </button>
          <button
            type="button"
            className="-mt-2 flex h-10 w-full items-center justify-center rounded-lg border border-[#4ab13a] bg-[#bdf57a]/60 text-xs font-semibold text-[#1f4a20] transition hover:border-[#3a9c2f] hover:bg-[#a8ea66]/70 hover:text-[#173a19]"
            onClick={onRegister}
          >
            Register
          </button>
        </div>
      </div>
    </section>
  );
}
