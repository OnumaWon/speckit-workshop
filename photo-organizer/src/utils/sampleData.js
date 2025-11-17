import { format } from 'date-fns'

const generateSamplePhotos = (count, date) => {
  const photos = []
  const photoSeeds = ['nature', 'city', 'people', 'animals', 'food', 'travel', 'architecture', 'abstract']
  
  for (let i = 0; i < count; i++) {
    const seed = photoSeeds[Math.floor(Math.random() * photoSeeds.length)]
    photos.push({
      id: `${date}-${i}`,
      title: `${seed} photo ${i + 1}`,
      url: `https://picsum.photos/seed/${seed}-${date}-${i}/300/300.jpg`,
      date: date,
    })
  }
  
  return photos
}

export const generateSampleData = () => {
  const albums = []
  const dates = [
    '2024-01',
    '2024-02', 
    '2024-03',
    '2024-04',
    '2024-05',
    '2024-06',
    '2024-07',
    '2024-08',
    '2024-09',
    '2024-10',
    '2024-11',
    '2024-12'
  ]
  
  dates.forEach((date, index) => {
    const photoCount = Math.floor(Math.random() * 20) + 5 // 5-25 photos per album
    albums.push({
      id: `album-${date}`,
      date: date,
      title: format(new Date(date + '-01'), 'MMMM yyyy'),
      photos: generateSamplePhotos(photoCount, date),
    })
  })
  
  return albums
}