function photo(key: string, category: string, caption: string, alt: string) {
  return { key, image: '/assets/school/' + key + '.webp', category, caption, alt }
}

export const schoolPhotos = {
  stage: photo('stage', 'Performing arts', 'The final pose', 'Students in orange and purple costumes pose with their arms raised on stage'),
  chess: photo('chess', 'Games', 'A game of chess', 'Two students consider their next move on a classroom chessboard'),
  rangoli: photo('rangoli', 'Art', 'Rangoli in the courtyard', 'Students in green house shirts add colour to a large peacock rangoli'),
  teamwork: photo('teamwork', 'Sport', 'A balancing act', 'Students in white uniforms form a human pyramid during a martial arts demonstration'),
  rainbow: photo('rainbow', 'Performing arts', 'Colours on stage', 'Young dancers perform in rows wearing rainbow skirts'),
  dance: photo('dance', 'Performing arts', 'A courtyard performance', 'Five dancers in colourful traditional dress raise their hands in unison'),
  formation: photo('formation', 'Performing arts', 'A group finale', 'Students in orange, green and yellow costumes form a pyramid on stage'),
}

export const communityPhotos = [schoolPhotos.rainbow, schoolPhotos.chess, schoolPhotos.formation]
export const pageBanners = new Map([
  ['about-us', schoolPhotos.dance],
  ['student', schoolPhotos.stage],
  ['facilities', schoolPhotos.chess],
])
export const activityPhotos = [schoolPhotos.teamwork, schoolPhotos.rangoli, schoolPhotos.formation]
