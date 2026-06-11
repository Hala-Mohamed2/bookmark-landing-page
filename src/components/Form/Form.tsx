import { useState, type FormEvent } from "react"



function Form() {

    const [email , setEmail] = useState('');
    const [error , setError] = useState('');

    const exist = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const handleSupmite = (e : FormEvent<HTMLFormElement>) =>{
        e.preventDefault();
        if(!exist.test(email)){
            setError("Whoops, makesure it's an email")
        }else{
            setEmail("");
            setError("");
        }
    } 
return (
    <div className="bg-blue-700 flex flex-col justify-center items-center text-center py-16 text-white">
        <div className="px-4 md:px-0">
            <h5 className="text-sm tracking-[5px] uppercase">35,000+ already joined</h5>
            <h1 className="text-2xl md:text-3xl  py-3">Stay up-to-date with what <br /> we’re doing</h1>
        </div>
        <form className="flex flex-col md:flex-row gap-7 md:gap-4 pt-3 relative" onSubmit={handleSupmite}>
            <input value={email} onChange={(e)=> setEmail(e.target.value)} className="bg-white focus:outline-none w-66 p-3 text-zinc-400 rounded-sm" type="text" placeholder="Enter Your email address.."/>
            {error && (<p className="bg-red-500 text-white text-sm absolute w-66 py-1 top-15 ">{error}</p>)}
            <button className="cursor-pointer bg-red-400 text-white py-2 px-6 rounded-sm">Contact Us</button>
        </form>
    </div>
)
}

export default Form
