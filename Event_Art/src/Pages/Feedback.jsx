export default function Feedback () {
    return (
        <section className="h-screen p-5 m-5">
            <h2 className="text-center text-2xl font-bold mb-5">Feedback</h2>
            <p className="text-center">Please leave your feedback here below.Thank you!</p>
            <form action="post">
                <fieldset>
                    <legend>Feedback</legend>

                    <label htmlFor="name">Enter you name:</label>
                    <input type="text" name="name" id="name" required placeholder="Enter name" autoComplete="on"/>

                    <label htmlFor="email">Enter your Email:</label>
                    <input type="email" name="email" id="email" required placeholder="Enter email" autoComplete="on"/>

                    <label htmlFor="event">Enter Event name</label>
                    <input type="text" name="event" id="event" required placeholder="Enter specific event name" autoComplete="on"/>

                    

                    <button type="submit" className="bg-fuchsia-700 py-3 px-5 inline-block rounded-full hover:bg-fuchsia-500 transition-colors">Submit</button>
                </fieldset>
            </form>
        </section>
    )
}