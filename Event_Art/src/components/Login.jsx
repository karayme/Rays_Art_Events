export default function Login(){
    return(
      <section>
        <h2>Login</h2>
        <fieldset>
            <label htmlFor="userName">Username:</label>
            <input type="text" required id="userName" placeholder="Enter username" autoComplete="on" />

            <label htmlFor="password">Password</label>
            <input type="password" required id="password" placeholder="Enter password" />

            
            <button type="submit" className="bg-fuchsia-700 py-3 px-5 inline-block rounded-full hover:bg-fuchsia-500 transition-colors">Log In</button>
        </fieldset>
      </section>  
    )
}