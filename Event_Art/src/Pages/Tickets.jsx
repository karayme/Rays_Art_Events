const Tickets = () => {
    return(
        <section className="h-screen p-5 m-5">
            <h2>Tickets</h2>
            <p>Book your tickets here</p>
            <form action="post">
                <fieldset>
                    <legend>Booking</legend>

                    <label htmlFor="name">Enter your FullName:</label>
                    <input type="text" name="name" id="name" required placeholder="Enter FullName"/>
                    
                    <label htmlFor="email">Enter email</label>
                    <input type="email" name="email" id="email" required placeholder="Enter email" />

                    <label htmlFor="event">Enter an Event:</label>
                    <input type="text" name="event" id="evant" required placeholder="Enter the event name" />

                    <label htmlFor="ticketsNumber">Enter number of Tickets:</label>
                    <input type="number" name="ticketsNumber" id="ticketsNumber" required placeholder="Enter number of Tickects"/>

                    
                    <button type="submit">Book Event</button>
                </fieldset>
            </form>
        </section>
    )
}

export default Tickets