import { Link } from "react-router"

const LoginPage = () => {
  return (
    <section className="h-screen p-5 m-5">

      <div>
        <h1 className="text-center text-2xl">
          Rays Art Exhibition
        </h1>
      </div>

      <div className="flex justify-center gap-5 mt-10">

        <Link
          to="/Login"
          className="bg-fuchsia-700 py-3 px-5 rounded-full hover:bg-fuchsia-500 transition-colors"
        >
          Login
        </Link>

        <Link
          to="/Signup"
          className="bg-fuchsia-700 py-3 px-5 rounded-full hover:bg-fuchsia-500 transition-colors"
        >
          Signup
        </Link>

      </div>

    </section>
  )
}

export default LoginPage