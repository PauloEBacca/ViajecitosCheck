import { useState, type ImgHTMLAttributes } from 'react'
import { picsumSeed } from '../../lib/travelImages'

type TravelImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'onError'> & {
  seed: string
}

export function TravelImage({ src, seed, alt, ...props }: TravelImageProps) {
  const [url, setUrl] = useState(src)

  return (
    <img
      {...props}
      src={url}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (url !== picsumSeed(seed)) setUrl(picsumSeed(seed))
      }}
    />
  )
}
