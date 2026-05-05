import Logo from '../assets/images/Logo.png'
import SideLogo from '../assets/images/SideLogo.png'
import Bottom1 from '../assets/images/Bottom1.png'
import Bottom2 from '../assets/images/Bottom2.png'
import LandingImage from '../assets/images/LandingImage.png'
import { useState } from 'react'

function LandingPage() {
  const [showmenu, setShowmenu] = useState(false)

  return (
    <div className="w-full bg-white">
      <div className='container mx-auto px-6 py-6'>
        <div className='flex flex-col  w-full'>
          <div className='flex justify-between m-3'>
            <div className='flex items-center gap-2'>
              <img src={Logo} alt="logo" className='w-15 h-15' />
              <h2 className='text-3xl font-bold'>Kurtis Classroom</h2>
            </div>

            <div className='flex gap-4'>
              <button className='px-8 py-2 bg-blue-500 text-white rounded hover:bg-yellow-500'>
                Sign up
              </button>
              <button className='px-8 py-2 bg-gray-200 rounded hover:bg-blue-500'>
                Login
              </button>

              <div>
                <img src={SideLogo} alt="SideLogo"
                  onClick={() => setShowmenu(!showmenu)}
                  className="w-full max-w-xs cursor-pointer hover:scale-105 transition duration-300" />
              </div>
              {showmenu && (
                <div className="absolute mt-2 bg-white shadow-lg rounded-lg p-4 w-40">
                  <ul className="flex flex-col gap-2">
                    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">Home</li>
                    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">School</li>
                    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">Work</li>
                    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">Learning app</li>
                    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">Self Study</li>
                    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">News</li>
                  </ul>
                </div>
              )}
            </div>

          </div>


        </div>


        <div className='flex flex-col md:flex-row items-end w-full mt-8 mr-8'>


          <div className='flex flex-col gap-6 m-9'>
            <p className='text-7xl font-semibold'>Make Learning Fun!</p>
            <p className='text-gray-600'>
              Any subject, in any language, on any device, for all ages!
            </p>

            <div><button className='px-8 py-2 bg-blue-500 text-white rounded hover:bg-green-600'>
              Sign up for free
            </button></div>

            <h6 className='text-sm text-gray-500'>or download the app</h6>

            <div className='flex gap-3'>
              <img src={Bottom1} alt="Bottom1" className='w-40 cursor-pointer' />
              <img src={Bottom2} alt="Bottom2" className='w-40 cursor-pointer' />
            </div>
          </div>


          <div>
            <img src={LandingImage} alt="Landing" className='w-full' />
          </div>

        </div>

      </div>
    </div>
  )
}

export default LandingPage