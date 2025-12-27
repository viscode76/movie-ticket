// import React from 'react'

// import { dummyShowsData } from '../assets/assets'
// import MovieCard from '../components/MovieCard'
// import BlurCircle from '../components/BlurCircle'

// const Favorite = () => {
//   return dummyShowsData.length > 0 ? (
//     <div className='relative my-30 mb-60 px-6 md:px-16 lg:px-40 xl:px-44 overflow-hidden min-h-[80vh]'>

//       <BlurCircle top='150px' left='0px' />
//       <BlurCircle bottom='50px' right='50px' />

//       <h1 className='text-lg font-medium my-4'>Your Favorite Movie</h1>

//       <div className=' mt-10 ml-15 flex flex-wrap max-sm:justify-center gap-8'>
//         {
//           dummyShowsData.map((movie) => {
//             return <MovieCard movie={movie} key={movie._id} />
//           })
//         }
//       </div>
//     </div>
//   ) : (
//     <div className='flex flex-col justify-center items-center h-screen'>
//       <h1 className='text-3xl font-bold text-center'>
//         No movies available
//       </h1>
//     </div>
//   )
// }

// export default Favorite





import React from 'react'
import { dummyShowsData } from '../assets/assets'
import MovieCard from '../components/MovieCard'
import BlurCircle from '../components/BlurCircle'
import { motion } from 'framer-motion'

const Favorite = () => {
  return dummyShowsData.length > 0 ? (
    <div className='relative my-30 mb-60 px-6 md:px-16 lg:px-40 xl:px-44 overflow-hidden min-h-[80vh]'>

      <BlurCircle top='150px' left='0px' />
      <BlurCircle bottom='50px' right='50px' />

      <h1 className='ml-15 text-lg font-medium my-4'>Your Favorite Movie</h1>

      <div className='mt-10 ml-15 flex flex-wrap max-sm:justify-center gap-8'>
        {
          dummyShowsData.map((movie, index) => (
            <motion.div
              key={movie._id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,   // 👈 stagger effect
                ease: "easeOut"
              }}
            >
              <MovieCard movie={movie} />
            </motion.div>
          ))
        }
      </div>
    </div>
  ) : (
    <div className='flex flex-col justify-center items-center h-screen'>
      <h1 className='text-3xl font-bold text-center'>
        No movies available
      </h1>
    </div>
  )
}

export default Favorite
