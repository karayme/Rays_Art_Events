export default function Login(){
    return(
      <section>
        <fieldset>
            <label htmlFor="userName">Username:</label>
            <input type="text" required id="userName" placeholder="create username" />

            <label htmlFor="password">Password</label>
            <input type="password" required id="password" placeholder="create password" />

            
            <button type="submit">Log In</button>
        </fieldset>
      </section>  
    )
}