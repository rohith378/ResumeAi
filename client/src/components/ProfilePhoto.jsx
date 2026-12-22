import { useEffect, useRef } from 'react'

export default function ProfilePhoto({ image, ...props }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!(image instanceof File)) return
    const url = URL.createObjectURL(image)
    ref.current.src = url
    return () => URL.revokeObjectURL(url)
  }, [image])
  return <img ref={ref} src={typeof image === 'string' ? image : undefined} {...props} />
}
