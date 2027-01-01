const Tickets = () => {
    return(
        <section className="h-screen p-5 m-5 justify-center items-center">
            <h2 className="text-center text-2xl font-bold mb-5">Tickets</h2>
            <p className="text-center">Book your tickets here</p>

            <div className="max-w-4xl w-full mx-auto items-center">
                <form action="post" className="border mt-4  w-200 h-100 shadow-2xl grid gap-4 bg-blue-800 bg-linear-to-bl from-purple-950 to-blue-950 rounded-2xl ">
                <fieldset className="m-4">
                    <legend className="text-center font-bold">Booking</legend>

                    <div className="m-4">
                        <label htmlFor="name">Enter your FullName:</label> <br />
                        <input type="text" name="name" id="name" required placeholder="Enter FullName" className="input"/>
                    </div>                  
                    
                    <div className="m-4">
                        <label htmlFor="email">Enter email:</label> <br />
                        <input type="email" name="email" id="email" required placeholder="Enter email" className="input"/>
                    </div>
                    
                    <div className="m-4">
                        <label htmlFor="event">Enter an Event:</label> <br />
                        <input type="text" name="event" id="evant" required placeholder="Enter the event name" className="input"/>
                    </div>
                    
                    <div className="m-4">
                        <label htmlFor="ticketsNumber">Enter number of Tickets:</label> <br />
                        <input type="number" name="ticketsNumber" id="ticketsNumber" required placeholder="Enter number of Tickects" className="input"/>
                    </div>
                    
                    
                    <button type="submit" className="bg-fuchsia-700 py-3 px-5 inline-block rounded-full hover:bg-fuchsia-500 transition-colors w-full">Book Event</button>
                </fieldset>
            </form>
            </div>
            
        </section>
    )
}

export default Tickets