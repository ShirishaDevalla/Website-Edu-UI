import DefaultGame from '../assets/images/DefaultGame.png'
import BottomName from '../assets/images/BottomName.png'
import { useState } from 'react'

function Game() {
  const [showImage, setShowImage] = useState(false);

  return (
    <div className="w-full bg-white">
      <div className="container mx-auto px-6 py-10">
        
        <h1 className='text-3xl font-bold mb-8 text-center'>
          Do You have a game code
        </h1>

        <h3 className='text-xl mb-8 text-center'>
          let's Play for a while!
        </h3>

        <div className="w-[720px] h-[400px] mx-auto flex items-center justify-center bg-yellow-400">
          
          {showImage ? (
            <img src={DefaultGame} alt="Default Game"
              className="w-full h-full object-cover" />
          ) : (
            <div className="flex flex-col items-center">
              <img src={BottomName} alt="name" />
              <button className="bg-white rounded-xl px-4 py-2 mt-4">
                write code here
              </button>
            </div>
          )}

        </div>

       
        <div className="text-center">
          <h3 className="text-xl m-6 cursor-pointer text-blue-600 underline"
            onClick={() => setShowImage(!showImage)} >
            Still more? Take a look to our features game
          </h3>
        </div>

      </div>
    </div>
  )
}

export default Game;