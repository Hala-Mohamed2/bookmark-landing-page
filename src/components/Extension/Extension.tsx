import {exten} from  './Extensions'

function Extension() {
return (
    <div>

        <div className="md:w-111 mx-auto text-center py-8 px-4 md:px-0">
            <h1 className="text-gray-900 text-2xl font-semibold">Download the extension</h1>
            <p className="text-gray-600 py-6">We’ve got more browsers in the pipeline. Please do let us know if you’ve got a favourite you’d like us to prioritize.</p>
        </div>

        <div className="md:w-200 mx-auto flex flex-col md:flex-row gap-5 justify-between my-8">
            {exten.map((item)=> (
                <div key={item.id} className="text-center bg-white md:w-111 w-66 mx-auto  shadow-2xl p-3 rounded-md">
                    <img className="mx-auto w-20" src={item.img} alt="" />
                    <h3 className="text-gray-800 font-semibold pt-4">{item.title}</h3>
                    <h4 className="text-gray-600 text-sm border-b border-dashed pb-4">{item.desc}</h4>
                    <button className="bg-blue-600 text-white rounded-sm cursor-pointer text-sm py-3 w-full mt-6">Add & Install Extension</button>
                </div>
            ))}
        </div>

    </div>
)
}

export default Extension
