import { useNavigate, Link } from "react-router"

export default function Signup() {

  const navigate = useNavigate()

  const handleSignup = (e) => {
    e.preventDefault()

    navigate("/Home")
  }

  return (
    <section>

      <h2>SignUp</h2>

      <form onSubmit={handleSignup}>

        <fieldset>

          <label htmlFor="name">Full Name:</label>
          <input type="text" required id="name" placeholder="Enter your full name" />

          <label htmlFor="userName">Username:</label>
          <input type="text" required id="userName" placeholder="Create username" />

          <label htmlFor="email">Email:</label>
          <input type="email" required id="email" placeholder="Enter your Email" />

          <label htmlFor="role">Select your role:</label>

          <select name="role" id="role">
            <option value="Artist">Organiser</option>
            <option value="Artist Lovers">Attendee</option>
          </select>

          <label htmlFor="password">Password:</label>
          <input type="password" required id="password" placeholder="Create password" />

          <label htmlFor="confirmPassword">Confirm Password:</label>
          <input type="password" required id="confirmPassword" placeholder="Confirm password" />

          <button type="submit">
            Sign Up
          </button>

        </fieldset>

      </form>

      <p>
        Already have an account? <Link to="/Login">Login</Link>
      </p>

    </section>
  )
}