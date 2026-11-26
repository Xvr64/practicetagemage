/**
 * Typographie française à l’affichage : espace insécable avant les unités
 * et la ponctuation haute, pour éviter « 20 » en fin de ligne et « % » au début de la suivante.
 */
export function fr(text: string): string {
  return text
    .replace(/(\d) (?=(%|€|km\/h|km|kg|cm|m|h|min|s|ans?)\b|%|€)/g, "$1 ")
    .replace(/(\d) (?=\d{3}\b)/g, "$1 ")
    .replace(/ ([?!:;»])/g, " $1")
    .replace(/« /g, "« ");
}
