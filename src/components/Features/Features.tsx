

type props = {
    futerBookMsrk : string;
    setFuterBookMsrk : React.Dispatch<React.SetStateAction<string>>
}



function Features({ futerBookMsrk , setFuterBookMsrk} : props) {


return (
    <div className="py-6">
        <div className="text-center md:w-122 mx-auto py-13 px-4 md:px-0">
            <h1 className="text-gray-800 font-bold text-3xl">Features</h1>
            <p className="text-gray-500 pt-4">Our aim is to make it quick and easy for you to access your favourite websites. Your bookmarks sync between your devices so you can access them on the go.</p>
        </div>

        <div>
            <div className="md:w-122 mx-auto flex flex-col md:flex-row md:gap-11 py-8 text-gray-600 md:border-b relative border-gray-300">
                <button onClick={()=> setFuterBookMsrk("Bookmark")} className="cursor-pointer border-b md:border-0 border-gray-300 py-5" >Simple Bookmarking</button>
                <button onClick={()=> setFuterBookMsrk("Searching")} className="cursor-pointer border-b md:border-0 border-gray-300 py-5">Speedy Searching</button>
                <button onClick={()=> setFuterBookMsrk("Sharing")} className="cursor-pointer border-b md:border-0 border-gray-300 py-5" >Easy Sharing</button>
            </div>

            <div className="container mx-auto my-11">
                {futerBookMsrk === 'Bookmark' && (
                    <div className="flex flex-col md:flex-row gap-16">
                        <img src="./images/illustration-features-tab-1.svg" alt="" />
                        <div className="md:w-111 text-center md:text-start pt-9">
                            <h1 className="text-gray-800 font-bold text-2xl md:text-3xl">Bookmark in one click</h1>
                            <p className="py-6 text-gray-600">Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.</p>
                            <button className="bg-blue-600 text-white py-2 px-5 rounded-sm cursor-pointer">More Info</button>
                        </div>
                    </div>
                )}
                {futerBookMsrk === 'Searching' && (
                    <div className="flex flex-col md:flex-row gap-16">
                        <img src="./images/illustration-features-tab-2.svg" alt="" />
                        <div className="md:w-111 text-center md:text-start pt-9">
                            <h1 className="text-gray-800 font-bold text-2xl md:text-3xl">Intelligent search</h1>
                            <p className="py-6 text-gray-600">Our powerful search feature will help you find saved sites in no time at all. No need to trawl through all of your bookmarks.</p>
                            <button className="bg-blue-600 text-white py-2 px-5 rounded-sm cursor-pointer">More Info</button>
                        </div>
                    </div>
                )}
                {futerBookMsrk === 'Sharing' && (
                    <div className="flex flex-col md:flex-row gap-16">
                        <img src="./images/illustration-features-tab-3.svg" alt="" />
                        <div className="md:w-111 text-center md:text-start pt-9">
                            <h1 className="text-gray-800 font-bold text-2xl md:text-3xl">Share your bookmarks</h1>
                            <p className="py-6 text-gray-600">Easily share your bookmarks and collections with others. Create a shareable link that you can send at the click of a button.</p>
                            <button className="bg-blue-600 text-white py-2 px-5 rounded-sm cursor-pointer">More Info</button>
                        </div>
                    </div>
                )}
            </div>
        </div>

    </div>
)
}

export default Features
