export const TEXTS_FR = [
  "Le succès n'est pas final, l'échec n'est pas fatal : c'est le courage de continuer qui compte vraiment dans cette épreuve de vitesse.",
  "La technologie progresse à une vitesse fulgurante et notre capacité à communiquer rapidement devient un atout majeur du futur.",
  "Chaque frappe est une décision, chaque mot est une victoire. La vitesse vient avec la pratique et la constance quotidienne.",
  "Le clavier est votre instrument, les mots sont vos notes. Jouez avec précision et laissez le flux guider vos doigts sur les touches.",
  "Dans un monde où l'information circule à grande vitesse, celui qui frappe vite et avec précision possède un avantage considérable.",
  "La maîtrise du clavier demande de la patience, de la concentration et une pratique régulière pour atteindre les sommets de vitesse.",
  "Le temps est la ressource la plus précieuse. Apprenez à taper vite et vous gagnerez des heures chaque semaine sur vos tâches.",
  "La précision est la mère de la vitesse. Avant de chercher à aller vite, assurez-vous que chaque touche est frappée correctement.",
]

export const TEXTS_EN = [
  "The quick brown fox jumps over the lazy dog near the riverside and continues running through the forest without looking back at all.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts when facing the ultimate typing challenge.",
  "Every keystroke is a decision, every word is a victory. Speed comes with practice and daily consistency on the keyboard.",
  "Technology advances at a breathtaking pace and our ability to communicate rapidly becomes a major asset for the future ahead.",
  "Mastering the keyboard requires patience, focus, and regular practice to reach the peaks of typing speed and accuracy.",
  "In a world where information flows at high speed, the one who types fast and accurately holds a considerable advantage over others.",
  "Time is the most precious resource. Learn to type fast and you will save hours every week on your daily tasks and work.",
  "Accuracy is the mother of speed. Before trying to go fast, make sure every key is struck correctly and with full intention.",
]

export function getRandomText(lang: 'fr' | 'en'): string {
  const pool = lang === 'fr' ? TEXTS_FR : TEXTS_EN
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  return shuffled.join(' ')
}