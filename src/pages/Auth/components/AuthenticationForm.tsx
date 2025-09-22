import { useState } from "react";

interface AuthFormProps {
  title: string;
  onSubmit: (email: string, password: string) => Promise<void>;
  buttonText: string;
  footerText: string;
  footerLink: string;
  footerLinkText: string;
  showGoogle?: boolean;
}

export default function AuthForm({
  title,
  onSubmit,
  buttonText,
  footerText,
  footerLink,
  footerLinkText,
  showGoogle = false,
}: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await onSubmit(email, password);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm border border-gray-200"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-900 mb-6">
          {title}
        </h2>

        {showGoogle && (
          <>
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 py-2 px-4 mb-4 border rounded-lg hover:bg-gray-50 transition"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5"
              />
              <span className="text-sm font-medium text-gray-700">
                Continue with Google
              </span>
            </button>

            <div className="flex items-center my-4">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="mx-3 text-xs text-gray-400">or</span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>
          </>
        )}

        {error && (
          <p className="text-red-500 text-center mb-4 text-sm">{error}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 text-sm"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 text-sm"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-white font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Please wait..." : buttonText}
        </button>

        <p className="mt-6 text-center text-gray-500 text-sm">
          {footerText}{" "}
          <a
            href={footerLink}
            className="text-blue-600 hover:underline font-medium"
          >
            {footerLinkText}
          </a>
        </p>
      </form>
    </div>
  );
}
