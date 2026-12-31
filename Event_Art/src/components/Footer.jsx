

export default function Footer(){
     const year = new Date().getFullYear(); 
    return(
        <div className="border-t-2 m-5 p-5">
           <p className="text-center text-lg"> &copy;Rays Art. All Rights Reserved Copyright {year} </p>
        </div>
    )
}