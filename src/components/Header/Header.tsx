type props = {
    setShowHead:React.Dispatch<React.SetStateAction<boolean>>
}


function Header({setShowHead}:props) {
return (
    <div>

        <div className="container mx-auto py-8 flex items-center justify-between">

            <div className="flex items-center justify-between w-full">
                <img className="w-33" src="./images/logo-bookmark.svg" alt="" />
                <img onClick={()=> setShowHead(true)} className="cursor-pointer flex md:hidden" src="./images/icon-hamburger.svg" alt="" />
            </div>

            <div className="hidden md:flex items-center gap-8 text-[13px] text-gray-700 ">
                <a href="">FEATURES</a>
                <a href="">PRICING</a>
                <a href="">CONTACT</a>
                <a className="bg-red-500 text-white py-1 px-6 rounded-sm cursor-pointer" href="">LOGIN</a>
            </div>
        </div>

    </div>
)
}

export default Header
