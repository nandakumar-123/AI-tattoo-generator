import React from 'react'

const ImagePreview = ({ image, error }) => {

  if (error) {
    return <p className='text-rose-600'>{error}</p>
  }

  if (!image) {
    return (
      <div className='h-64 bg-white text-gray-500 border rounded-2xl grid place-items-center mt-10'>
        Waiting for your ideas...
      </div>
    )
  }

  return (
    <div className='bg-white border rounded-2xl p-4 shadow-sm mt-10'>
      <img
        src={image}
        alt="AI generated tattoo"
        className="w-full rounded-xl object-cover"
      />
      <div className='flex justify-end mt-2'>
        <a
          href={image}
          download="Tattoo.png"
          className='text-sm px-3 py-2 rounded-lg border hover:bg-gray-50'
        >
          Download PNG
        </a>
      </div>
    </div>
  )
}

export default ImagePreview
