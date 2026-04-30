import React from 'react'

const Loading = () => {
  return (
    <div className='text-white flex flex-col justify-center items-center h-screen font-semibold text-xl'>
        <div className='animate-spin rounded-full h-12 w-12 border-t-4 border-blue-400 border-solid'></div>
         <p  className='mt-4'>Loading... </p>
    </div>
  )
}

export default Loading