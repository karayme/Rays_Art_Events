export default function Feedback () {
    return (
        <section>
            <h2>Feedback</h2>
            <p>Please leave your feedback here below.Thank you!</p>
            <form action="post">
                <fieldset>
                    <legend>Feedback</legend>

                    <label htmlFor="name">Enter you name:</label>
                    <input type="text" name="name" id="name" required placeholder="Enter name" />

                    <label htmlFor="email">Enter your Email:</label>
                    <input type="email" name="email" id="email" required placeholder="Enter email"/>

                    <label htmlFor="event">Enter Event name</label>
                    <input type="text" name="event" id="event" required placeholder="Enter specific event name"/>

                    <textarea name="message" id="message">Enter your feedback</textarea>
                    <input type="text" name="message" id="message" placeholder="Enter your feedback"/>

                    <button type="submit">Submit</button>
                </fieldset>
            </form>
        </section>
    )
}