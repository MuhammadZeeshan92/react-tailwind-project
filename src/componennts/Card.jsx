import React from 'react'

const Card = (data) => {
    return (
        <div className='w-full h-screen flex justify-center items-center'>
            <div className='w-80 h-[28rem] bg-green-900 text-white rounded-2xl flex flex-col justify-center items-center gap-4'>
                <img className='pb-7' src={data.img} alt="" />
                <div className='text-center px-4'>
                <h1 className='text-3xl font-bold mb-3'>{data.h1}</h1>
                <p>{data.p}</p>
                </div>
            </div>
        </div>
    )
}

export default Card