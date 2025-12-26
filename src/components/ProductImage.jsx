import { useMemo, useState } from 'react'
import { localProductCandidates } from '../utils/images.js'

export default function ProductImage({ product, alt, className, ...props }) {
  const candidates = useMemo(() => localProductCandidates(product), [product])
  const [idx, setIdx] = useState(0)
  const src = candidates[idx]
  const onError = () => {
    if (idx < candidates.length - 1) setIdx(i => i + 1)
  }
  return (
    <img
      src={src}
      alt={alt ?? product?.name ?? 'Product'}
      className={className}
      onError={onError}
      loading="lazy"
      {...props}
    />
  )
}
