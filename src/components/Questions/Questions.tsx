import { useState } from "react"

const quest = [
    {
        id:1,
        title:'What is Bookmark?',
        img:'./images/icon-arrow.svg',
        desc:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt justo eget ultricies fringilla. Phasellus blandit ipsum quis quam ornare mattis.',
    },
    {
        id:2,
        title:'How can I request a new browser?',
        img:'./images/icon-arrow.svg',
        desc:'Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet. Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdie tVivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet.',
    },
    {
        id:3,
        title:'Is there a mobile app?',
        img:'./images/icon-arrow.svg',
        desc:'Sed consectetur quam id neque fermentum accumsan. Praesent luctus vestibulum dolor, ut condimentum urna vulputate eget. Cras in ligula quis est pharetra mattis sit amet pharetra purus. Sed sollicitudin ex et ultricies bibendum.',
    },
    {
        id:4,
        title:'What about other Chromium browsers?',
        img:'./images/icon-arrow.svg',
        desc:'Integer condimentum ipsum id imperdiet finibus. Vivamus in placerat mi, at euismod dui. Aliquam vitae neque eget nisl gravida pellentesque non ut velit.',
    },
]



function Questions() {

    const [open , setOpen] = useState<number | null>(null);

return (
    <div>
        <div className="md:w-111 px-4 md:px-0 text-center mx-auto pt-15">
            <h1 className="text-gray-800 text-3xl font-semibold">Frequently Asked Questions</h1>
            <p className="text-zinc-500 py-4">Here are some of our FAQs. If you have any other questions you’d like answered please feel free to email us.</p>
        </div>

        <div className="md:w-122 px-4 md:px-0 mx-auto py-9">
            {quest.map((item , index) => (
                <div key={item.id}>
                    <div className="border-t border-gray-300 py-4">
                        <div onClick={()=> setOpen(open == index ? null : index)} className="flex cursor-pointer transition duration-200 justify-between items-center">
                            <h1 className="text-gray-800 text-[19px]">{item.title}</h1>
                            <img className={`cursor-pointer ${open == index ? "rotate-180" : ''}`} src={item.img} alt="" />
                        </div>
                        <p className={`py-2 text-zinc-600 text-sm transition duration-200  ${open == index ? "block" : 'hidden'}`}>{item.desc}</p>
                    </div>
                </div>
            ))}
        </div>
        <div className="text-center py-6">
            <button className="bg-blue-600 text-white rounded-sm py-2 px-4 cursor-pointer">More Info</button>
        </div>
    </div>
)
}

export default Questions
