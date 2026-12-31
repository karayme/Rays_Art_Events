const Events = () => {
    return(
        <section className="h-screen p-5 m-5">
            <h1>Ticketing</h1>
            <p>Create Events and Ticketing</p>
            <form>
                <fieldset>
                    <legend>Events</legend>

                    <label htmlFor="eventName">Enter event name:</label>
                    <input type="text" name="eventName" id="eventName" required placeholder="create event's name"/>

                    <label htmlFor="artistName">Enter Artist name</label>
                    <input type="text" name="artistName" id="artistName" required placeholder="Artist Name" />

                    <label htmlFor="location">Enter location</label>
                    <input type="text" name="location" id="location" required placeholder="Events location" />

                    <label htmlFor="time">Enter time</label>
                    <input type="text" name="time" id="time" />

                    <label htmlFor="date">Enter events date</label>
                    <input type="date" name="date" id="date" required placeholder="Events date"/>

                    <button type="submit">Create Event</button>
                </fieldset>
            </form>

        </section>
    )
}

export default Events;