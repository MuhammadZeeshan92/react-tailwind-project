import React from 'react'
import { TypeAnimation } from 'react-type-animation';

const Main = () => {
  return (
     <div className='text-white font-bold absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-full text-center'>
    <p className='text-6xl ml-24'>Coding is</p> <br /> 
    <TypeAnimation
    className='text-white font-bold'
      sequence={[
        // Same substring at the start will only be typed out once, initially
        `Fun`,
        1000, // wait 1s before replacing "Mice" with "Hamsters"
        'Art',
        1000,
        'Logic',
        1000,
        'Ideas',
        1000,
        'Creativity'
      ]}
      wrapper="span"
      speed={50}
      style={{color: 'green', fontSize: '2em', display: 'inline-block' }}
      repeat={Infinity}
    />
    </div>
  )
}

export default Main