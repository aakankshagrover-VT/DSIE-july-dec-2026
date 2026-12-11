import { useLocation, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const destination =
    (location.state as { from?: string } | null)?.from ?? "/dashboard";

  function handleLogin() {
    sessionStorage.setItem("taskboard-demo-auth", "true");

    navigate(destination, { replace: true });
  }

  return (
    <main className="mx-auto mt-24 max-w-md rounded-xl border border-slate-200 p-8">
      <h1 className="text-2xl font-bold">TaskBoard Login</h1>

      <p className="my-4 text-slate-600">
        Demo authentication for protected route testing.
      </p>

      <button
        type="button"
        onClick={handleLogin}
        className="focus-ring rounded-lg bg-blue-700 px-4 py-2 text-white"
      >
        Sign in to demo
      </button>
    </main>
  );
}
