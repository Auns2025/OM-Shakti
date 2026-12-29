import exterior from './exterior.jpg'
import hero from './hero.jpg'
import interior from './interior.jpg'
import painter from './painter.jpg'

const aboutPhotos = import.meta.glob('./about-*.jpg', { eager: true, query: '?url', import: 'default' })
const newHero = import.meta.glob('./hero-new.jpg', { eager: true, query: '?url', import: 'default' })

export const ABOUT_IMAGES = [
  aboutPhotos['./about-1.jpg'] ?? exterior,
  aboutPhotos['./about-2.jpg'] ?? interior,
  aboutPhotos['./about-3.jpg'] ?? painter,
]

export const HERO_IMAGE = newHero['./hero-new.jpg'] ?? hero
