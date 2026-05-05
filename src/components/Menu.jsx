import CardImage1 from '../assets/images/CardImage1.png'
import CardImage2 from '../assets/images/CardImage2.png'
import CardImage3 from '../assets/images/CardImage3.png'

function Menu() {
  const cardmenu = [
    {
      id: 1,
      img: CardImage1,
      name: "Kurtis Classroom",
      desc: "The next generation of corporate learning.",
      lastmsg: "Learn more"
    },
    {
      id: 1,
      img: CardImage2,
      name: "Kurtis Classroom",
      desc: "The next generation of corporate learning.",
      lastmsg: "Learn more"
    },
    {
      id: 1,
      img: CardImage3,
      name: "Kurtis Classroom",
      desc: "Create and teach interactive lessons students will love!",
      lastmsg: "Learn more"
    }
  ]

  return (
    <div className="w-full bg-white">
      <div className="container mx-auto px-6 py-10">
         <h1 className='text-3xl font-bold mb-8 text-center'>
          Amazing Things are Happenig 
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {cardmenu.map((item) => (
            <div key={item.id} className="relative rounded-xl overflow-hidden" >

             
              <img src={item.img} alt={item.name}
                className="w-full h-44 object-cover" />

           
              <div className="absolute inset-0 bg-black/10"></div>

             
              <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">

                <h1 className="text-lg text-black font-semibold">
                  {item.name}
                </h1>

                <p className="text-sm mb-2">
                  {item.desc}
                </p>

                <button className="text-blue-300 font-medium hover:underline">
                  {item.lastmsg}
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>

  )
}

export default Menu