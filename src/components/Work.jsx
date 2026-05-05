import CreateImage from '../assets/images/CreateImage.png'
import HostImage from '../assets/images/HostImage.png'
import PlayImage from '../assets/images/playImage.png'
import FinalImage from '../assets/images/FinalImage.png'
import CustomerLogo from '../assets/images/CustomerLogo.png'
import CustomerImage from '../assets/images/CustomerImage.png'

function Work() {

  const ImageWork = [
    {
      id: 1,
      img: CreateImage,
      name: "Create",
      msg: "It only takes minutes to create a learning game or trivia quiz on any topic, in any language."
    },
    {
      id: 2,
      img: HostImage,
      name: "Host or Share",
      msg: "Host a live game with questions on a big screen or share a game with remote players."
    },
    {
      id: 3,
      img: PlayImage,
      name: "Play",
      msg: "Game on! Join a kahoot with a PIN provided by the host and answer questions on your device."
    }
  ]

  return (
    <div className="w-full bg-white ">
      <div className="container mx-auto px-6 py-3">

        <h1 className='text-3xl font-bold mb-10 text-center'>
          How Does Kurtis Work?
        </h1>


        <div className="flex flex-col flex items-center justify-center gap-10">

          {ImageWork.map((item) => (
            <div key={item.id} className="flex flex-col md:flex-row items-center gap-6" >


              <img src={item.img} alt={item.name} className="w-40 h-40 object-contain" />


              <div className='ml-7'>
                <h2 className="text-xl font-semibold mb-2">
                  {item.name}
                </h2>
                <p className="text-gray-600 w-[300px]">
                  {item.msg}
                </p>
              </div>

            </div>
          ))}

        </div>


        <div className='bg-blue-500 ml-[390px] text-white flex flex-col md:flex-row  items-center justify-center gap-6 p-6 mt-12 rounded-xl w-[720px] h-[400px]'>

          <img src={CustomerImage} alt="customer" className="w-48 rounded" />

          <div>
            <h1 className="text-xl font-bold mb-2">
              Martha | Norwegian Air
            </h1>

            <p className="mb-4">
              Recusandae sunt voluptate repellat velit dolorem eos nostrum cupiditate.
              Labore porro cupiditate reiciendis enim neque.
            </p>

            <img src={CustomerLogo} alt="logo" className="w-32" />
          </div>

        </div>


        <div className='flex flex-col md:flex-row items-center justify-center gap-6 mt-12'>

          <img className='w-[300px]' src={FinalImage} alt="finalimage" />

          <div><h1 className="text-2xl font-bold">
            Ready to make learning fun?
          </h1>
            <button className='px-8 py-3 bg-blue-500 text-white rounded hover:bg-yellow-400 mt-5'>
              Sign up for free
            </button>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Work;