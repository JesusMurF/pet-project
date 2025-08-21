type User = { name: string; email: string; id: number };

export default async function Home() {
  // const response = await fetch('http://localhost:3000/api', { method: 'GET' });
  // const users: User[] = await response.json();
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            {/* Aquí iría el ícono */}
            <span className="text-2xl">🌊</span>
          </div>
        </div>

        {/* Title */}
        <h2 className="mt-6 text-center text-2xl font-semibold text-gray-900">
          Welcome back
        </h2>
        <p className="mt-2 text-center text-sm text-gray-500">
          Please enter your details to sign in.
        </p>

        {/* Social login buttons */}
        <div className="mt-6 flex justify-center space-x-4">
          <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50">
            
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50">
            G
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50">
            T
          </button>
        </div>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <div className="h-px flex-1 bg-gray-200"></div>
          <span className="mx-4 text-sm text-gray-400">OR</span>
          <div className="h-px flex-1 bg-gray-200"></div>
        </div>

        {/* Email */}
        <form action="">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              E-Mail Address
            </label>
            <input
              type="email"
              placeholder="Enter your email..."
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
            />
          </div>

          {/* Password */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
              />
              {/* Icono de ojo a la derecha */}
              <span className="absolute inset-y-0 right-3 flex items-center text-gray-400">
                👁
              </span>
            </div>
          </div>
        </form>

        {/* Remember me & Forgot password */}
        <div className="mt-4 flex items-center justify-between">
          <label className="flex items-center space-x-2 text-sm text-gray-600">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300"
            />
            <span>Remember me</span>
          </label>
          <a href="#" className="text-sm text-gray-600 hover:underline">
            Forgot password?
          </a>
        </div>

        {/* Sign in button */}
        <button className="mt-6 w-full rounded-lg bg-black py-2 text-sm font-medium text-white hover:bg-gray-900">
          Sign in
        </button>

        {/* Sign up link */}
        <p className="mt-6 text-center text-sm text-gray-500">
          Don't have an account yet?{' '}
          <a href="#" className="font-medium text-black hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}
