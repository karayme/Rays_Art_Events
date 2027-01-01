const Events = () => {
    return(
        <section className="h-screen p-5 m-5">
            <h2 className="text-center text-2xl font-bold mb-5">Events</h2>
            <p className="text-center">Create Events and Ticketing</p>

            <div className="max-w-4xl w-full mx-auto items-center">
                <form action="post" className="border mt-4  w-200 h-110 shadow-2xl grid gap-4 bg-blue-800 bg-linear-to-bl from-purple-950 to-blue-950 rounded-2xl ">
                <fieldset className="m-4">
                    <legend className="text-center font-bold">Events</legend>

                    <div className="m-4">
                           <label htmlFor="eventName">Enter event name:</label> <br />
                           <input type="text" name="eventName" id="eventName" required placeholder="create event's name" autoComplete="on" className="input"/>
                    </div>                 

                    <div className="m-4">
                        <label htmlFor="artistName">Enter Artist name:</label> <br />
                        <input type="text" name="artistName" id="artistName" required placeholder="Artist Name" autoComplete="on" className="input"/>
                    </div>

                    <div className="m-4">
                        <label htmlFor="location">Enter location:</label> <br />
                        <input type="text" name="location" id="location" required placeholder="Events location" autoComplete="on" className="input"/>
                    </div>
                    
                    <div className="m-4">
                        <label htmlFor="time">Enter time:</label> <br />
                        <input type="text" name="time" id="time" className="input"/>
                    </div>
                    
                    <div className="m-4">
                        <label htmlFor="date">Enter events date:</label> <br />
                        <input type="date" name="date" id="date" required placeholder="Events date" className="input"/>
                    </div>
                    

                    <button type="submit" className="bg-fuchsia-700 py-3 px-5 inline-block rounded-full hover:bg-fuchsia-500 transition-colors w-full" >Create Event</button>
                </fieldset>
            </form>
            </div>
            

        </section>
    )
}

export default Events;