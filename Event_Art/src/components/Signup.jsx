export default function Signup(){
    return(
        <section>
            <h2>SignUp</h2>
            <form action="post">
                <fieldset>
                   <label htmlFor="name">Full Name:</label>
                   <input type="text" required id="name" placeholder="Enter your full name " autoComplete="on" />

                   <label htmlFor="userName">Username:</label>
                   <input type="text" required id="userName" placeholder="create username" autoComplete="on" />

                   <label htmlFor="email">Email:</label>
                   <input type="Email" required id="email" placeholder="Enter your Email" autoComplete="on" />

                   <label htmlFor="role">Select your role:</label>
                   <select name="role" id="role">
                    <option value="Artist">Organiser</option>
                    <option value="Artist Lovers">Attendee</option>
                   </select>

                   <label htmlFor="password">Password</label>
                   <input type="password" required id="password" placeholder="create password" />

                   <label htmlFor="confirmPassword">Confirm Password</label>
                   <input type="password" required id="confirmPassword" placeholder="Confirm password" />

                   <button type="submit" className="bg-fuchsia-700 py-3 px-5 inline-block rounded-full hover:bg-fuchsia-500 transition-colors">Sign Up</button>
                </fieldset>
            </form>
        </section>
    )
}