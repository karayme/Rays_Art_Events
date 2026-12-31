import Signup from "../components/Signup.jsx";
import Login from "../components/Login.jsx";


export default function Homepage (){
    return ( 
        <section className="h-screen p-5 m-5">
          <Signup/>
          <Login/>
        </section>
    )
}