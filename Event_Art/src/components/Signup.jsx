export default function Signup(){
    return(
        <section>
            <h2>SignUp</h2>
            <form action="post">
                <fieldset>
                   <label htmlFor="name">Full Name:</label>
                   <input type="text" required id="name" placeholder="Enter your full name" />

                   <label htmlFor="userName">Username:</label>
                   <input type="text" required id="userName" placeholder="create username" />

                   <label htmlFor="email">Email:</label>
                   <input type="Email" required id="email" placeholder="Enter your Email"/>

                   <label htmlFor="role">Select your role:</label>
                   <select name="role" id="role">
                    <option value="Artist">Artist</option>
                    <option value="Artist Lovers">Artist lover</option>
                   </select>

                   <label htmlFor="password">Password</label>
                   <input type="password" required id="password" placeholder="create password" />

                   <label htmlFor="confirmPassword">Confirm Password</label>
                   <input type="password" required id="cofirmPassword" placeholder="Confirm password" />

                   <button type="submit">Sign Up</button>
                </fieldset>
            </form>
        </section>
    )
}