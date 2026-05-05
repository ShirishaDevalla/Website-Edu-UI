import Icon1 from '../assets/images/Icon1.png'
import Icon2 from '../assets/images/Icon2.png'
import Icon3 from '../assets/images/Icon3.png'
import Icon4 from '../assets/images/Icon4.png'

function LegalStuff() {
  const Appindex = [{
    id: 1,
    img: Icon1,
    name: "Engaging group and distance learning for teachers and students.",
    lastmsg: "Learn more"
  },
  {
    id: 1,
    img: Icon2,
    name: "For training, e-learning, interactive presentations and more.",
    lastmsg: "Learn more"
  },
  {
    id: 1,
    img: Icon3,
    name: "Apps and games for family fun or home study.",
    lastmsg: "Learn more"
  },
  {
    id: 1,
    img: Icon4,
    name: "Engage kids with the Kahoot! family of learning apps.",
    lastmsg: "Learn more"
  }]

  return (
    <div className="w-full bg-white">
      <div className='container mx-auto px-6 py-10'>

        <h1 className='text-3xl font-bold mb-8 text-center'>
          Who is Kurtis for?
        </h1>

        
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>

          {Appindex.map((item) => (
            <div
              key={item.id}
              className='bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition text-center'
            >
              <img
                src={item.img}
                alt={item.name}
                className='w-16 h-16 mb-4 mx-auto'
              />

              <p className='text-gray-700 mb-4'>
                {item.name}
              </p>

              <button className='text-blue-500 font-medium hover:underline'>
                {item.lastmsg}
              </button>
            </div>
          ))}

          
          <div className='col-span-1 sm:col-span-2 md:col-span-4 flex justify-center mt-4'>
            <button className='px-8 py-2 bg-blue-500 text-white rounded-xl  hover:bg-green-600'>
              Sign up for Now
            </button>
          </div>

        </div>

      </div>
    </div>
  )
}

export default LegalStuff