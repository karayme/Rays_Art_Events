

export default function Footer(){
     const year = new Date().getFullYear(); 
    return(
        <section>
           <p> &copy;Rays Art. All Rights Reserved Copyright {year} </p>
        </section>
    )
}