export function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\.\/\+]/g, "-")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function localProductCandidates(product) {
  const cat = slugify(product?.category || "")
  const name = slugify(product?.name || "")
  const base = `/products/${cat}/${name}`
  const candidates = []
  if (product?.image) candidates.push(product.image)

  candidates.push(
    `${base}.webp`,
    `${base}.jpg`,
    `${base}.png`
  )
  return candidates
}
