import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export function Login() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    setLoading(true);

    const { error } =
      await supabase.auth.signInWithPassword(
        {
          email,
          password,
        }
      );

    setLoading(false);

    if (error) {
      return alert(
        "Email ou senha inválidos"
      );
    }

    navigate("/admin");
  }

  return (
    <section className="min-h-screen bg-[#FCF8F3] flex items-center justify-center px-5">
      <div className="w-full max-w-md bg-white border border-[#ECE1D4] rounded-xl p-8">

        <h1 className="text-3xl text-center text-[#3A342F] font-light">
          Login Admin
        </h1>

        <p className="text-center text-[#8B8178] mt-2">
          Gili Joias
        </p>

        <form
          onSubmit={handleLogin}
          className="mt-8 space-y-4"
        >
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="w-full border border-[#E6DCCF] rounded-xl px-5 py-4 outline-none"
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full border border-[#E6DCCF] rounded-xl px-5 py-4 outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#C9A96E] text-white py-4"
          >
            {loading
              ? "Entrando..."
              : "Entrar"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Login