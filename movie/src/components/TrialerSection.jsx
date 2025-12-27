import React, { useState } from 'react'
import { dummyTrailers } from '../assets/assets'
import ReactPlayer from 'react-player'
import BlurCircle from './BlurCircle';
import { PlayCircleIcon } from 'lucide-react';

function TrialerSection() {

    const [currentTrialer, setCurrentTrialer] = useState(dummyTrailers[0]);
    console.log(dummyTrailers[0].videoUrl)

    return (
        <div className='px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden mt-20'>

            <p className='text-gray-300 font-medium text-lg max-w-[960px]'>
                Trialers
            </p>

            <div className='relative mt-15'>

                <BlurCircle top='-100px' right='-100px' />

                <ReactPlayer src={currentTrialer.videoUrl} controls={false}
                    className='mx-auto max-w-full' width="960px" height="540px" />
            </div>

            <div className='group grid grid-cols-4 gap-4 md:gap-8 mt-15 max-w-3xl mx-auto'>
                {
                    dummyTrailers.map((trialer) => {
                        return <div key={trialer.image} onClick={() => {setCurrentTrialer(trialer)}}
                            className='relative group-hover:not-hover:opacity-50 hover:-translate-y-1 
                                duration-300 transition max-md:h-60 md:max-h-60 cursor-pointer' >
  
                            <img src={trialer.image} alt="trialer"
                                className='rounded-lg w-full h-full object-cover brightness-75'
                            />

                            <PlayCircleIcon strokeWidth={1.6}
                                className='lucide lucide-circle-play 
                                absolute top-1/2 left-1/2 w-5 md:w-8 h-5 md:h-12 transform -translate-x-1/2 -translate-y-1/2'
                            />
                        </div>
                    })
                }
            </div>

        </div>
    )
}









export default TrialerSection