const imageKeywords: Record<string, string> = {
  'laptop': 'https://images.unsplash.com/photo-1496182194708-5d5c8d8b1c5a?w=500',
  'office': 'https://images.unsplash.com/photo-1497366754889-0c75a89f76ab?w=500',
  'meeting': 'https://images.unsplash.com/photo-1552664766-c6ff4f9a7b3a?w=500',
  'coffee': 'https://images.unsplash.com/photo-1509042273542-5c1d7c0b3b0a?w=500',
  'phone': 'https://images.unsplash.com/photo-1586955120335-94dd64c1d2b3?w=500',
  'computer': 'https://images.unsplash.com/photo-1517694714827-0b56a8e43641?w=500',
  'desk': 'https://images.unsplash.com/photo-1518450354655-a54041e7e4a7?w=500',
  'woman': 'https://images.unsplash.com/photo-1573496359141-1c67c4e5e3a8?w=500',
  'man': 'https://images.unsplash.com/photo-1507003215389-358b5b6b5b5b?w=500',
  'document': 'https://images.unsplash.com/photo-1586281888608-96c6523d43f8?w=500',
  'printer': 'https://images.unsplash.com/photo-1612817342626-66e0e1c4e8c1?w=500',
  'keyboard': 'https://images.unsplash.com/photo-1587831999338-5f9a8c1e2b3c?w=500'
}

const defaultImages = [
  'https://images.unsplash.com/photo-1497366754889-0c75a89f76ab?w=500',
  'https://images.unsplash.com/photo-1496182194708-5d5c8d8b1c5a?w=500',
  'https://images.unsplash.com/photo-1552664766-c6ff4f9a7b3a?w=500',
  'https://images.unsplash.com/photo-1517694714827-0b56a8e43641?w=500'
]

let imageIndex = 0

export function getImageUrl(description: string): string {
  if (!description) {
    return defaultImages[imageIndex++ % defaultImages.length]
  }

  const descLower = description.toLowerCase()
  
  for (const [keyword, url] of Object.entries(imageKeywords)) {
    if (descLower.includes(keyword)) {
      return url
    }
  }
  
  return defaultImages[imageIndex++ % defaultImages.length]
}
