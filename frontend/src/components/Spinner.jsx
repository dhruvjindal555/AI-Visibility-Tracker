import React from 'react'

export default function Spinner() {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
      <div className="w-20 h-20 border-4 border-black border-t-transparent animate-spin rounded-full"
           style={{
             borderTopColor: "transparent",
             borderRightColor: "#7B5CFF",
             borderBottomColor: "#FF4FD8",
             borderLeftColor: "#1E90FF"
           }}
      />
    </div>
  )
}