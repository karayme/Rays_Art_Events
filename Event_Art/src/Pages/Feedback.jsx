
export default function Feedback () {
    return (
        <section className="h-screen p-5 m-5">
            <h2 className="text-center text-2xl font-bold mb-5">Feedback</h2>
            <p className="text-center">Please leave your feedback here below.Thank you!</p>

            <div className="max-w-4xl w-full mx-auto items-center">
                <form action="post" className="border mt-4  w-200 h-115 shadow-2xl grid gap-4 bg-blue-800 bg-linear-to-bl from-purple-950 to-blue-950 rounded-2xl ">
                <fieldset className="m-4">
                    <legend className="text-center font-bold">Feedback</legend>
                    
                    <div className="m-4">   
                        <label htmlFor="name">Full Name:</label> <br />
                        <input type="text" name="name" id="name" required placeholder="Enter name" autoComplete="on" className="input"/>
                    </div>

                    <div className="m-4">
                        <label htmlFor="email">Email:</label> <br />
                        <input type="email" name="email" id="email" required placeholder="Enter your email" autoComplete="on" className="input"/>
                    </div>

                    <div className="m-4">
                        <label htmlFor="event">Event Name:</label> <br />
                        <input type="text" name="event" id="event" required placeholder="Enter specific event name" autoComplete="on" className="input"/>
                    </div>

                    <div className="m-4">
                        <label htmlFor="message">Feedback:</label> <br />
                        <textarea name="message" id="message" rows={4} cols={30}  placeholder="Enter your feedback" className="input"></textarea>
                    </div>                

                    <button type="submit" className="bg-fuchsia-700 py-3 px-5 inline-block rounded-full hover:bg-fuchsia-500 transition-colors w-full">Submit</button>
                </fieldset>
            </form>
            </div>
            
        </section>
    )
}