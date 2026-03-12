import { useState } from "react";

import { BrandIcon } from "../components/icons";
import leftArrow from "../assets/left-arrow.svg";

type RegisterPageProps = {
  onRegister: (payload: {
    username: string;
    email: string;
    password: string;
    full_name: string;
  }) => void;
  onBack: () => void;
  isLoading?: boolean;
  error?: string | null;
};

export function RegisterPage({
  onRegister,
  onBack,
  isLoading = false,
  error,
}: RegisterPageProps) {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setLocalError("Password tidak sama.");
      return;
    }
    setLocalError(null);
    onRegister({
      username,
      email,
      password,
      full_name: fullName,
    });
  };

  return (
    <section
      className="flex h-screen items-center justify-center overflow-hidden px-5"
      style={{
        fontFamily:
          '"Lexend Deca", "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
      }}
    >
      <div className="relative h-[642px] w-[490px] overflow-hidden rounded-[2.4rem] bg-gradient-to-b from-[#eefbe1] via-[#d6f7b4] to-[#9bea49] p-8 text-cassy-ink shadow-[0_30px_70px_-45px_rgba(18,90,70,0.55)]">
        <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-white/35 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 -right-12 h-40 w-40 rounded-full bg-white/25 blur-3xl" />

        <button
          type="button"
          onClick={onBack}
          className="absolute left-6 top-6 z-30 flex h-10 w-10 items-center justify-center rounded-full transition duration-150 hover:bg-white/80 hover:shadow-[0_0_0_6px_rgba(255,255,255,0.55),0_10px_26px_-6px_rgba(60,120,90,0.45)] focus-visible:bg-white/80 focus-visible:shadow-[0_0_0_6px_rgba(255,255,255,0.55),0_10px_26px_-6px_rgba(60,120,90,0.45)] pointer-events-auto"
          aria-label="Back to login"
        >
          <img src={leftArrow} alt="" className="h-6 w-6" />
        </button>

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-2 flex h-25 w-25 items-center justify-center [&>img]:h-full [&>img]:w-full [&>img]:object-contain">
            <BrandIcon />
          </div>
        </div>

        <form className="relative z-10 mt-2 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2f3b2c]">
            Fullname
            <input
              type="text"
              placeholder="Enter Fullname"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className="mt-2 h-10 w-full rounded-lg border border-white/70 bg-white px-3 text-sm text-[#2f3b2c] outline-none placeholder:text-[#8aa38b] shadow-[0_12px_26px_-20px_rgba(50,90,70,0.6)] focus:border-[#6bd23c] hover:border-[#6bd23c]"
            />
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2f3b2c]">
              Username
              <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="mt-2 h-10 w-full rounded-lg border border-white/70 bg-white px-3 text-sm text-[#2f3b2c] outline-none placeholder:text-[#8aa38b] shadow-[0_12px_26px_-20px_rgba(50,90,70,0.6)] focus:border-[#6bd23c] hover:border-[#6bd23c]"
              />
            </label>

            <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2f3b2c]">
              Email
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 h-10 w-full rounded-lg border border-white/70 bg-white px-3 text-sm text-[#2f3b2c] outline-none placeholder:text-[#8aa38b] shadow-[0_12px_26px_-20px_rgba(50,90,70,0.6)] focus:border-[#6bd23c] hover:border-[#6bd23c]"
              />
            </label>
          </div>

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

          <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2f3b2c]">
            Confirm Password
            <input
              type="password"
              placeholder="Enter Confirm Password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="mt-2 h-10 w-full rounded-lg border border-white/70 bg-white px-3 text-sm text-[#2f3b2c] outline-none placeholder:text-[#8aa38b] shadow-[0_12px_26px_-20px_rgba(50,90,70,0.6)] focus:border-[#6bd23c] hover:border-[#6bd23c]"
            />
          </label>

          {localError ? (
            <div className="rounded-xl border border-[#ffd9d9] bg-[#fff5f5] px-3 py-2 text-xs text-[#b14444]">
              {localError}
            </div>
          ) : null}

          {error ? (
            <div className="rounded-xl border border-[#ffd9d9] bg-[#fff5f5] px-3 py-2 text-xs text-[#b14444]">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isLoading}
            className="mt-10 flex h-11 w-full items-center justify-center rounded-lg bg-[#0a8b2a] text-sm font-semibold text-white shadow-[0_16px_30px_-22px_rgba(16,80,30,0.75)] transition hover:bg-[#087621] disabled:cursor-not-allowed disabled:opacity-70 active:scale-[0.99]"
          >
            {isLoading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </section>
  );
}
