

function Hero() {
return (
    <div className="container mx-auto flex md:flex-row flex-col-reverse my-9">

        <div className="md:w-200 pt-12 text-center md:text-start">
            <h1 className="text-gray-800 font-semibold text-2xl md:text-4xl">A Simple Bookmark <br /> Manager</h1>
            <p className="md:w-111 py-4 text-gray-500">A clean and simple interface to organize your favourite websites. Open a new 
            browser tab and see your sites load instantly. Try it for free.</p>
            <div className="flex gap-4 mt-6">
                <button className="bg-blue-600 text-white text-sm py-2 px-4 md:px-6 rounded-sm cursor-pointer">Get it on Chrome</button>
                <button className="bg-white text-gray-800 shadow-lg text-sm py-2  md:px-6 rounded-sm cursor-pointer">Get it on Firefox</button>
            </div>
        </div>

        <div>
            <img className="w-200" src="./images/illustration-hero.svg" alt="" />
        </div>

    </div>
)
}

export default Hero
