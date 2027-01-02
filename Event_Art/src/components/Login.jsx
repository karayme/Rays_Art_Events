import { useNavigate, Link } from "react-router"

export default function Login() {

  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    navigate("/Home")
  }

  return (
    <section>

      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <fieldset>

          <label htmlFor="userName">Username:</label>

          <input
            type="text"
            required
            id="userName"
            placeholder="Enter username"
          />

          <label htmlFor="password">Password:</label>

          <input
            type="password"
            required
            id="password"
            placeholder="Enter password"
          />

          <button type="submit">
            Log In
          </button>

        </fieldset>

      </form>

      <p>
        Don't have an account? <Link to="/Signup">Sign up</Link>
      </p>

    </section>
  )
}