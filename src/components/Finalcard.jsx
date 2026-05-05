import BottomName from '../assets/images/BottomName.png'
import Bottom1 from '../assets/images/Bottom1.png'
import Bottom2 from '../assets/images/Bottom2.png'
import Bottom3 from '../assets/images/Bottom3.png'
import Bottom4 from '../assets/images/Bottom4.png'
import Bottom5 from '../assets/images/Bottom5.png'
import Instagram from '../assets/images/Instagram.png'
import Tiktok from '../assets/images/Tiktok.png'
import Twitter from '../assets/images/Twitter.png'
import Facebook from '../assets/images/Facebook.png'
import LinkedIn from '../assets/images/LinkedIn.png'

function Finalcard() {
  return (
    <div className="w-full bg-white">
      <div className="container mx-auto px-6 py-10">

        <div className='bg-blue-500 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 p-6 text-white'>

          {/* LEFT SECTION */}
          <div className='flex flex-col gap-4'>
            <img src={BottomName} alt="name" className='w-32' />

            <h1 className='text-lg font-semibold'>Get The App</h1>

            <div className='flex flex-col gap-2'>
              <img src={Bottom1} alt="" className='w-32' />
              <img src={Bottom2} alt="" className='w-32' />
              <img src={Bottom3} alt="" className='w-32' />
            </div>

            <div className='flex gap-3 mt-2'>
              <img src={LinkedIn} alt="" className='w-6' />
              <img src={Facebook} alt="" className='w-6' />
              <img src={Instagram} alt="" className='w-6' />
              <img src={Twitter} alt="" className='w-6' />
              <img src={Tiktok} alt="" className='w-6' />
            </div>
          </div>

          {/* ABOUT */}
          <div>
            <h1 className='text-lg font-semibold mb-3'>About</h1>
            <ul className="flex flex-col gap-2 text-sm">
              <li>Company</li>
              <li>Leadership</li>
              <li>Jobs - HIRING!</li>
              <li>Pricing</li>
              <li>Press</li>
              <li>Investors</li>
            </ul>
          </div>

          {/* SOLUTION */}
          <div>
            <h1 className='text-lg font-semibold mb-3'>Solution</h1>
            <ul className="flex flex-col gap-2 text-sm">
              <li>At School</li>
              <li>At Work</li>
              <li>At Home</li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h1 className='text-lg font-semibold mb-3'>Resources</h1>
            <ul className="flex flex-col gap-2 text-sm">
              <li>Study with Kurtis</li>
              <li>Blog</li>
              <li>Kurtis Certified</li>
              <li>Help Center</li>
              <li>Library</li>
              <li>Shop</li>
              <li>Safety Center</li>
            </ul>
          </div>

          {/* LEGAL */}
          <div className='flex flex-col gap-3'>
            <h1 className='text-lg font-semibold'>Legal</h1>

            <ul className="flex flex-col gap-2 text-sm">
              <li>Terms and Conditions</li>
              <li>Privacy Policy</li>
              <li>US Privacy Laws</li>
              <li>Children’s Privacy Policy</li>
              <li>Inclusion and Accessibility Policy</li>
            </ul>

            <div className='flex flex-col gap-2 mt-2'>
              <img src={Bottom4} alt="" className='w-28' />
              <img src={Bottom5} alt="" className='w-28' />
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Finalcard