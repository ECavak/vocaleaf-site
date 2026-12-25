export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window

/** Says `text` with the device's own voice, as the app does. */
export function speak(text: string, voice: string) {
  if (!canSpeak()) return
  const say = new SpeechSynthesisUtterance(text)
  say.lang = voice
  const base = voice.split('-')[0]
  const voices = speechSynthesis.getVoices()
  const tag = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-')
  const match = voices.find((v) => tag(v) === voice) ?? voices.find((v) => tag(v).startsWith(base))
  if (match) say.voice = match
  say.rate = 0.9
  speechSynthesis.cancel()
  speechSynthesis.speak(say)
}
