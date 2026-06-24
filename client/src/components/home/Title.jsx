import React from 'react'

const Title = ({title, description}) => {
  return (
    <div className="text-center mt-6 text-slate-700">
      <h1 className="text-4xl font-bold text-slate-800">{title}</h1>
      <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">{description}</p>
    </div>
  )
}

export default Title