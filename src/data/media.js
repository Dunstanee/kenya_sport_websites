/**
 * Remote photos via Unsplash CDN (hotlink OK per Unsplash guidelines).
 * For production, download and serve from your own CDN or bucket.
 */
function u(id, w = 1400) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`
}

export const credit = 'Photos: Unsplash'

export const hero = {
  home: {
    src: u('1574629810360-7efbbe195018', 2000),
    alt: 'Floodlit football pitch and stadium seating seen from above',
  },
}

/** Home “desk” cards */
export const deskPhotos = {
  football: {
    src: u('1431324155629-1a6deb1dec8d', 1200),
    alt: 'Aerial view of a marked football pitch',
  },
  rally: {
    src: u('1558618666-fcd25c85cd64', 1200),
    alt: 'Motorsport competitors kicking up dust on a stage',
  },
  athletics: {
    src: u('1461896836934-ffe607ba8211', 1200),
    alt: 'Runners on an athletics track',
  },
  teamSports: {
    src: u('1551958219-acbc608c6377', 1200),
    alt: 'Rugby players in a scrum on a grass pitch',
  },
  school: {
    src: u('1523240795612-9a054b0db644', 1200),
    alt: 'University students walking on a campus lawn',
  },
  news: {
    src: u('1504711434969-e33886168f5c', 1200),
    alt: 'City skyline at dusk with buildings in silhouette',
  },
}

export const pageBanners = {
  football: {
    src: u('1574629810360-7efbbe195018', 1600),
    alt: 'Green football pitch and white goal inside a stadium',
  },
  rally: {
    src: u('1568605117036-5fe5e7bab0b7', 1600),
    alt: 'Performance car on a road suggesting speed and motion',
  },
  athletics: {
    src: u('1461896836934-ffe607ba8211', 1600),
    alt: 'Athletes on a red running track',
  },
}

export const teamPhotos = {
  rugby: {
    src: u('1551958219-acbc608c6377', 1200),
    alt: 'Rugby scrum on a grass field',
  },
  volleyball: {
    src: u('1554068865-24cecd4e34b8', 1200),
    alt: 'Indoor volleyball match at the net',
  },
  basketball: {
    src: u('1546519638-68e109498ffc', 1200),
    alt: 'Basketball going through the hoop',
  },
}

/** News brief thumbnails by `newsBriefs` id */
export const newsPhotos = {
  'safari-2026': {
    src: u('1516026672322-bc52d61a55d5', 1000),
    alt: 'Open savanna landscape with acacia trees',
  },
  katsuta: {
    src: u('1568605117036-5fe5e7bab0b7', 1000),
    alt: 'Red sports car on tarmac suggesting motorsport',
  },
  'fkf-police': {
    src: u('1431324155629-1a6deb1dec8d', 1000),
    alt: 'Football pitch markings from above',
  },
  'leopards-gor': {
    src: u('1522770179533-24471fcdba45', 1000),
    alt: 'Evening city skyline with warm light',
  },
  chan: {
    src: u('1574629810360-7efbbe195018', 1000),
    alt: 'Stadium and pitch seen from the stands',
  },
}

/** School calendar cards — keyed by stable title slug */
export const schoolPhotos = {
  'National ball games — western circuit': {
    src: u('1546519638-68e109498ffc', 1000),
    alt: 'Basketball hoop and backboard',
  },
  'KSSSA rugby 15s — Nairobi finals week': {
    src: u('1551958219-acbc608c6377', 1000),
    alt: 'Rugby players contesting the ball',
  },
  'Kenya National Music Festivals': {
    src: u('1514320291840-2e0a9bf2a9ae', 1000),
    alt: 'Orchestra musicians with string instruments',
  },
  'Hockey and swimming coastal qualifiers': {
    src: u('1592656094267-764a45160876', 1000),
    alt: 'Volleyball player reaching for the ball indoors',
  },
}

export const venueStrip = {
  src: u('1522770179533-24471fcdba45', 1800),
  alt: 'Urban skyline at dusk',
}
