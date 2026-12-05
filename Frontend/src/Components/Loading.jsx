
import React from 'react'

const Loading = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <div className="flex flex-col items-center gap-4">

        <div className="w-12 h-12 border-4 border-gray-600 border-t-violet-500 rounded-full animate-spin"></div>

        <h2 className="text-white text-lg font-medium">
          Loading...
        </h2>

      </div>
    </div>
  )
}

export default Loading
