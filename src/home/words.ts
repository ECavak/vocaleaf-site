import type { Lang } from '../content'

/** One learning language and its word for "leaf", copied from the app's own word packs. */
export type Word = {
  id: string
  /** The language's name in its own script. */
  name: string
  /** BCP 47 tag for the browser's voice. */
  voice: string
  rtl?: boolean
  term: string
  pron: string
  level: string
  meaning: Record<Lang, string>
  example: string
  /** The example in the reader's language; null when it already is in that language. */
  translation: Record<Lang, string | null>
}

export const words: readonly Word[] = [
  {
    id: "es", name: "Español", voice: "es-ES",
    term: "hoja", pron: "/ˈoxa/", level: "A2",
    meaning: { en: "leaf", tr: "yaprak" },
    example: "Una hoja amarilla cayó del árbol sobre mi hombro.",
    translation: { en: "A yellow leaf fell from the tree onto my shoulder.", tr: "Ağaçtan sarı bir yaprak omzuma düştü." },
  },
  {
    id: "fr", name: "Français", voice: "fr-FR",
    term: "feuille", pron: "/fœj/", level: "A2",
    meaning: { en: "leaf", tr: "yaprak" },
    example: "Une feuille jaune est tombée de l'arbre sur mon épaule.",
    translation: { en: "A yellow leaf fell from the tree onto my shoulder.", tr: "Ağaçtan sarı bir yaprak omzuma düştü." },
  },
  {
    id: "de", name: "Deutsch", voice: "de-DE",
    term: "Blatt", pron: "/blat/", level: "A2",
    meaning: { en: "leaf", tr: "yaprak" },
    example: "Ein gelbes Blatt fiel vom Baum auf meine Schulter.",
    translation: { en: "A yellow leaf fell from the tree onto my shoulder.", tr: "Ağaçtan sarı bir yaprak omzuma düştü." },
  },
  {
    id: "it", name: "Italiano", voice: "it-IT",
    term: "foglia", pron: "/ˈfɔʎʎa/", level: "A2",
    meaning: { en: "leaf", tr: "yaprak" },
    example: "Una foglia gialla è caduta dall'albero sulla mia spalla.",
    translation: { en: "A yellow leaf fell from the tree onto my shoulder.", tr: "Ağaçtan sarı bir yaprak omzuma düştü." },
  },
  {
    id: "pt-BR", name: "Português", voice: "pt-BR",
    term: "folha", pron: "/ˈfoʎɐ/", level: "A2",
    meaning: { en: "leaf", tr: "yaprak" },
    example: "Uma folha amarela caiu da árvore no meu ombro.",
    translation: { en: "A yellow leaf fell from the tree onto my shoulder.", tr: "Ağaçtan sarı bir yaprak omzuma düştü." },
  },
  {
    id: "tr", name: "Türkçe", voice: "tr-TR",
    term: "yaprak", pron: "/japˈɾak/", level: "A2",
    meaning: { en: "leaf", tr: "ağacın yeşil, düz parçası" },
    example: "Ağaçtan sarı bir yaprak omzuma düştü.",
    translation: { en: "A yellow leaf fell from the tree onto my shoulder.", tr: null },
  },
  {
    id: "en", name: "English", voice: "en-US",
    term: "leaf", pron: "/lif/", level: "A2",
    meaning: { en: "the flat green part of a plant", tr: "yaprak" },
    example: "A yellow leaf fell from the tree onto my shoulder.",
    translation: { en: null, tr: "Ağaçtan sarı bir yaprak omzuma düştü." },
  },
  {
    id: "ru", name: "Русский", voice: "ru-RU",
    term: "лист", pron: "/lʲist/", level: "A2",
    meaning: { en: "leaf", tr: "yaprak" },
    example: "Жёлтый лист упал с дерева мне на плечо.",
    translation: { en: "A yellow leaf fell from the tree onto my shoulder.", tr: "Ağaçtan sarı bir yaprak omzuma düştü." },
  },
  {
    id: "ar", name: "العربية", voice: "ar-SA", rtl: true,
    term: "ورقة شجر", pron: "waraqat shajar", level: "A2",
    meaning: { en: "leaf", tr: "yaprak" },
    example: "سقطت ورقة شجر صفراء من الشجرة على كتفي.",
    translation: { en: "A yellow leaf fell from the tree onto my shoulder.", tr: "Ağaçtan sarı bir yaprak omzuma düştü." },
  },
  {
    id: "ja", name: "日本語", voice: "ja-JP",
    term: "葉", pron: "は (ha)", level: "A2",
    meaning: { en: "leaf", tr: "yaprak" },
    example: "木から黄色い葉が一枚、私の肩に落ちてきた。",
    translation: { en: "A yellow leaf fell from the tree onto my shoulder.", tr: "Ağaçtan sarı bir yaprak omzuma düştü." },
  },
  {
    id: "ko", name: "한국어", voice: "ko-KR",
    term: "잎", pron: "ip", level: "A2",
    meaning: { en: "leaf", tr: "yaprak" },
    example: "나무에서 노란 잎 하나가 내 어깨 위로 떨어졌다.",
    translation: { en: "A yellow leaf fell from the tree onto my shoulder.", tr: "Ağaçtan sarı bir yaprak omzuma düştü." },
  },
  {
    id: "zh-Hans", name: "简体中文", voice: "zh-CN",
    term: "叶子", pron: "yèzi", level: "A2",
    meaning: { en: "leaf", tr: "yaprak" },
    example: "一片黄色的叶子从树上落到了我的肩膀上。",
    translation: { en: "A yellow leaf fell from the tree onto my shoulder.", tr: "Ağaçtan sarı bir yaprak omzuma düştü." },
  },
  {
    id: "zh-Hant", name: "繁體中文", voice: "zh-TW",
    term: "葉子", pron: "yèzi", level: "A2",
    meaning: { en: "leaf", tr: "yaprak" },
    example: "一片黃色的葉子從樹上掉到我的肩膀上。",
    translation: { en: "A yellow leaf fell from the tree onto my shoulder.", tr: "Ağaçtan sarı bir yaprak omzuma düştü." },
  },
]
