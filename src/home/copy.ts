import type { Lang } from '../content'

const en = {
  nav: { word: 'The word', journey: 'Journey', games: 'Games', languages: 'Languages' },
  hero: {
    title: ['Words, where', 'you already look'],
    lead: 'Vocaleaf puts a word from the language you’re learning on your iPhone’s Lock Screen, and new ones follow through the day.',
    pick: 'Pick the language you’re learning',
    phone: 'An iPhone Lock Screen with the Vocaleaf widget',
  },
  word: {
    title: 'Inside one word',
    lead: 'Tap the widget and the whole word opens: how it sounds, what it means and how people use it.',
    sound: 'How it sounds', listen: 'Listen', meaning: 'What it means', noun: 'noun', level: 'Level', sentence: 'In a sentence',
  },
  journey: {
    title: 'One island at a time',
    lead: 'Journey turns your words into short steps: new words, a game, a review. Nine steps make a chapter, and the next island is always in sight.',
    today: 'Today’s words match your level, your goal and the topics you choose.',
    journeyAlt: 'The Journey screen in Vocaleaf: a path of floating islands, each one a step',
    todayAlt: 'The Today screen in Vocaleaf: the word of the day with its meaning and an example',
  },
  games: {
    title: 'Play the words you’re learning',
    lead: 'Letter Wheel and Word guess work in all 13 languages, Hangman and Word chain in eight.',
    items: [
      { art: 'game-wheel', name: 'Letter Wheel', line: 'A word for every letter, in three minutes.' },
      { art: 'game-guess', name: 'Word guess', line: 'Read the clue, find the word.' },
      { art: 'game-hangman', name: 'Hangman', line: 'Guess the word one letter at a time.' },
      { art: 'game-chain', name: 'Word chain', line: 'Start with the last letter of the word before.' },
    ],
  },
  languages: {
    title: 'One leaf, 13 languages',
    lead: 'About 5,000 words in each, from A1 to C2. Learn more than one and each keeps its own level.',
    hint: 'Tap a word to hear it.',
  },
  closing: {
    title: 'Your first word is ready',
    lead: 'No account and no ads. The words live inside the app, so you can learn without a connection too.',
    small: 'For iPhone and iPad with iOS 17 or later. The yearly plan starts with a 3-day free trial, and the app shows the price before you buy.',
    scan: 'Scan with your iPhone camera',
  },
}

const tr: typeof en = {
  nav: { word: 'Kelime', journey: 'Yolculuk', games: 'Oyunlar', languages: 'Diller' },
  hero: {
    title: ['Kelimeler, zaten', 'baktığın yerde'],
    lead: 'Vocaleaf, öğrendiğin dilden bir kelimeyi iPhone’unun kilit ekranına koyar. Gün içinde yenileri gelir.',
    pick: 'Öğrendiğin dili seç',
    phone: 'Vocaleaf widget’ının göründüğü bir iPhone kilit ekranı',
  },
  word: {
    title: 'Bir kelimenin içi',
    lead: 'Widget’a dokun, kelimenin tamamı açılsın: nasıl okunur, ne demek, cümlede nasıl durur.',
    sound: 'Okunuşu', listen: 'Dinle', meaning: 'Anlamı', noun: 'isim', level: 'Seviye', sentence: 'Bir cümlede',
  },
  journey: {
    title: 'Her adımda bir ada',
    lead: 'Yolculuk, kelimelerini kısa adımlara böler: yeni kelimeler, bir oyun, bir tekrar. Dokuz adım bir bölüm eder; sıradaki ada hep görünürdedir.',
    today: 'Bugünün kelimeleri seviyene, hedefine ve seçtiğin konulara göre gelir.',
    journeyAlt: 'Vocaleaf’in Yolculuk ekranı: her biri bir adım olan yüzen adalardan bir yol',
    todayAlt: 'Vocaleaf’in Bugün ekranı: günün kelimesi, anlamı ve örnek cümlesi',
  },
  games: {
    title: 'Öğrendiğin kelimelerle oyna',
    lead: 'Parola ve kelime tahmini 13 dilin hepsinde, adam asmaca ve kelime zinciri sekizinde oynanır.',
    items: [
      { art: 'game-wheel', name: 'Parola', line: 'Üç dakikada her harf için bir kelime.' },
      { art: 'game-guess', name: 'Kelime tahmini', line: 'İpucunu oku, kelimeyi bul.' },
      { art: 'game-hangman', name: 'Adam asmaca', line: 'Kelimeyi harf harf tahmin et.' },
      { art: 'game-chain', name: 'Kelime zinciri', line: 'Önceki kelimenin son harfiyle başla.' },
    ],
  },
  languages: {
    title: 'Bir yaprak, 13 dil',
    lead: 'Her birinde A1’den C2’ye yaklaşık 5.000 kelime. Birden çok dil öğreniyorsan her biri kendi seviyesini korur.',
    hint: 'Bir kelimeye dokun, okunuşunu duy.',
  },
  closing: {
    title: 'İlk kelimen hazır',
    lead: 'Hesap yok, reklam yok. Kelimeler uygulamanın içinde; internet olmadan da öğrenirsin.',
    small: 'iOS 17 ve üstü iPhone ve iPad için. Yıllık plan 3 günlük ücretsiz denemeyle başlar; fiyatı satın almadan önce uygulamada görürsün.',
    scan: 'iPhone kameranla okut',
  },
}

export const copy: Record<Lang, typeof en> = { en, tr }
