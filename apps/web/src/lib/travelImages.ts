export function unsplashPhoto(id: string, width = 1000) {
  return `https://images.unsplash.com/photo-${id}?w=${width}&q=80&auto=format&fit=crop`
}

export function picsumSeed(seed: string) {
  return `https://picsum.photos/seed/${seed}/1000/700`
}

export const KYOTO_HERO = unsplashPhoto('1493976040374-85c8e12f0c0e')
