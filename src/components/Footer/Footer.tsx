

function Footer() {
return (
    <div className="bg-gray-800 flex items-center justify-between gap-6 md:gap-0 flex-col md:flex-row py-5 px-11">
        <div className="flex items-center flex-col md:flex-row gap-6 md:gap-12">
            <img className="invert brightness-0" src="./images/logo-bookmark.svg" alt="" />
            <div className="flex flex-col md:flex-row gap-6 text-white text-sm">
                <a href="">FEATURES</a>
                <a href="">PRICING</a>
                <a href="">CONTACT</a>
            </div>
        </div>
        <div className="flex gap-6">
            <img src="./images/icon-facebook.svg" alt="" />
            <img src="./images/icon-twitter.svg" alt="" />
        </div>
    </div>
)
}

export default Footer
