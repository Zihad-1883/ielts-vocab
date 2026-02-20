const DICTIONARY_API = 'https://api.dictionaryapi.dev/api/v2/entries/en'

export const fetchWordData = async (word) => {
  try {
    const res = await fetch(`${DICTIONARY_API}/${encodeURIComponent(word)}`)
    if (!res.ok) throw new Error('Word not found')
    const data = await res.json()
    return data[0]
  } catch {
    return null
  }
}

export const playAudio = (audioUrl) => {
  if (audioUrl) {
    const audio = new Audio(audioUrl)
    audio.play()
  }
}
