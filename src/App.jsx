import React from 'react'

function App() {
  return (
    <div className='bg-gray-200 h-screen flex items-center justify-center'>
      <div className='bg-white rounded-4xl p-8 shadow-lg w-6/12'>
      <h1 className='text-4xl font-bold'>PDF Merger</h1>
      <button className='relative bg-indigo-600 text-white font-medium px-12 py-3 rounded-lg hover:bg-blue-600 active:scale-80 duration-300 mt-6'>Choose Pdf files
      <input
      type='file'
      multiple
      accept='.pdf'
      className='absolute top-0 left-0 w-full h-full rounded-lg opacity-0'
      />
      </button>
      </div>
    </div>
  )
}

export default App
