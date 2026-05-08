export interface GameStats {
  wpm: number
  accuracy: number
  errors: number
  streak: number
  topStreak: number
  charTyped: number
  charCorrect: number
}

export const initialStats: GameStats = {
  wpm: 0,
  accuracy: 100,
  errors: 0,
  streak: 0,
  topStreak: 0,
  charTyped: 0,
  charCorrect: 0,
}

export function calcWPM(charCorrect: number, elapsedSeconds: number): number {
  if (elapsedSeconds <= 0) return 0
  const minutes = elapsedSeconds / 60
  const words = charCorrect / 5
  return Math.round(words / minutes)
}

export function calcAccuracy(charCorrect: number, charTyped: number): number {
  if (charTyped === 0) return 100
  return Math.round((charCorrect / charTyped) * 100)
}

export function getRank(wpm: number): string {
  if (wpm >= 100) return 'LÉGENDE DE LA FRAPPE'
  if (wpm >= 80)  return 'EXPERT TYPISTE'
  if (wpm >= 60)  return 'SPEEDSTER'
  if (wpm >= 40)  return 'PRO EN PROGRESSION'
  if (wpm >= 20)  return 'APPRENTI RAPIDE'
  return 'DÉBUTANT'
}

export function getAnalysis(wpm: number, accuracy: number): string {
  if (wpm >= 100 && accuracy >= 98)
    return `Votre vitesse est **légendaire** ! Vous frappez avec une précision chirurgicale. Vous êtes dans l'élite mondiale des typistes.`
  if (wpm >= 80)
    return `Votre vitesse est **excellente** ! Concentrez-vous sur la fluidité plutôt que la rapidité pure pour atteindre le palier **Elite**.`
  if (wpm >= 60)
    return `**Bonne performance** ! Entraînez-vous sur les bigrammes difficiles et les mots de plus de 7 lettres pour atteindre le niveau **Expert**.`
  if (wpm >= 40)
    return `Votre progression est **solide**. Concentrez-vous sur la précision avant la vitesse. Pratiquez 15 minutes par jour.`
  return `Bon début ! La clé est la **régularité**. Ne regardez pas vos doigts, fixez l'écran et pratiquez chaque jour.`
}

export function getNextGoal(wpm: number): string {
  const next = wpm < 20 ? 20 : wpm < 40 ? 40 : wpm < 60 ? 60 : wpm < 80 ? 80 : 100
  const badge =
    next >= 100 ? 'Légende' :
    next >= 80  ? 'Expert' :
    next >= 60  ? 'Speedster' :
    next >= 40  ? 'Pro' : 'Apprenti'
  return `Prochain objectif : ${next} WPM pour débloquer le badge "${badge}".`
}