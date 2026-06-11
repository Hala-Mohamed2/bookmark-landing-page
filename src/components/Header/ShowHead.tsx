type props = {
    setShowHead: React.Dispatch<React.SetStateAction<boolean>>
}

function ShowHead({setShowHead}:props) {
return (
    <div className="fixed md:hidden flex flex-col justify-between inset-0 bg-gray-900/90 p-6">
        <div>
            <div className="flex items-center justify-between">
                <img className="brightness-0 invert" src="./images/logo-bookmark.svg" alt="" />
                <img onClick={()=> setShowHead(false)} className="cursor-pointer" src="./images/icon-close.svg" alt="" />
            </div>
            <div className="py-8 text-gray-200 tracking-[2px] flex flex-col text-center gap-6">
                <a className="border-t border-gray-700 pt-4" href="">FEATURES</a>
                <a className="border-t border-gray-700 pt-4" href="">PRICING</a>
                <a className="border-y border-gray-700 pt-4 pb-4" href="">CONTACT</a>
                <a className="border border-gray-100 text-gray-100 py-3 rounded-sm " href="">LOGIN</a>
            </div>
        </div>
        <div  className="flex items-center  gap-8 justify-center ">
            <img src="./images/icon-facebook.svg" alt="" />
            <img src="./images/icon-twitter.svg" alt="" />
        </div>
    </div>
)
}

export default ShowHead
