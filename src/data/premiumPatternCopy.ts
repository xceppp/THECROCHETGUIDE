import { type Locale } from "../i18n";
import { type PremiumPattern } from "./premiumPatterns";

type PatternCopy = Pick<PremiumPattern, "title" | "description" | "headline" | "benefits" | "imageAlt">;

const COPY: Record<string, Partial<Record<Exclude<Locale, "en">, PatternCopy>>> = {
  "lemon-plastic-bag-holder": {
    es: {
      title: "Dispensador de bolsas con limones",
      headline: "Imprime el dispensador de malla con limones",
      description:
        "Un dispensador de malla colgante, con abertura frontal, dos correas y limones. La edición imprimible sigue el tutorial gratis.",
      imageAlt:
        "Ilustración de un dispensador de malla amarillo pálido con limones y una abertura frontal.",
      benefits: [
        "Un PDF para imprimir y tener junto al ganchillo",
        "El mismo dispensador de limones que este tutorial gratis",
        "Lo entrega Etsy. No se envía nada",
      ],
    },
    fr: {
      title: "Distributeur de sacs aux citrons",
      headline: "Imprimez le distributeur en filet aux citrons",
      description:
        "Un distributeur en filet à suspendre, avec une ouverture devant, deux brides et des citrons. L'édition à imprimer suit le tutoriel gratuit.",
      imageAlt:
        "Illustration d'un distributeur en filet jaune pâle avec des citrons et une ouverture devant.",
      benefits: [
        "Un PDF à imprimer et à garder près du crochet",
        "Le même distributeur aux citrons que ce tutoriel gratuit",
        "Livré par Etsy. Rien n'est expédié",
      ],
    },
    it: {
      title: "Dispenser di sacchetti ai limoni",
      headline: "Stampa il dispenser a rete con i limoni",
      description:
        "Un dispenser a rete da appendere, con apertura davanti, due cinghie e limoni. L'edizione da stampare segue il tutorial gratuito.",
      imageAlt:
        "Illustrazione di un dispenser a rete giallo pallido con limoni e un'apertura davanti.",
      benefits: [
        "Un PDF da stampare e tenere accanto all'uncinetto",
        "Lo stesso dispenser ai limoni di questo tutorial gratuito",
        "Lo consegna Etsy. Non si spedisce nulla",
      ],
    },
  },
  "christmas-tree-plastic-bag-holder": {
    es: {
      title: "Dispensador de bolsas en forma de árbol",
      headline: "Imprime el dispensador en forma de árbol",
      description:
        "Un árbol hueco que guarda bolsas de supermercado, con tronco marrón y filas de abanicos. La edición imprimible sigue el tutorial gratis.",
      imageAlt: "Ilustración de un dispensador de bolsas en forma de árbol verde bosque, con tronco marrón.",
      benefits: [
        "Un PDF para imprimir y tener junto al ganchillo",
        "El mismo árbol que este tutorial gratis",
        "Lo entrega Etsy. No se envía nada",
      ],
    },
    fr: {
      title: "Distributeur de sacs en sapin",
      headline: "Imprimez le distributeur en sapin",
      description:
        "Un sapin creux qui range les sacs d'épicerie, avec un tronc brun et des rangs de coquilles. L'édition à imprimer suit le tutoriel gratuit.",
      imageAlt: "Illustration d'un distributeur de sacs en sapin vert forêt, avec un tronc brun.",
      benefits: [
        "Un PDF à imprimer et à garder près du crochet",
        "Le même sapin que ce tutoriel gratuit",
        "Livré par Etsy. Rien n'est expédié",
      ],
    },
    it: {
      title: "Dispenser di sacchetti ad albero",
      headline: "Stampa il dispenser a forma di albero",
      description:
        "Un albero cavo che tiene i sacchetti della spesa, con tronco marrone e file di ventagli. L'edizione da stampare segue il tutorial gratuito.",
      imageAlt: "Illustrazione di un dispenser di sacchetti a forma di albero verde bosco, con tronco marrone.",
      benefits: [
        "Un PDF da stampare e tenere accanto all'uncinetto",
        "Lo stesso albero di questo tutorial gratuito",
        "Lo consegna Etsy. Non si spedisce nulla",
      ],
    },
  },
  "christmas-garlic-holder": {
    es: {
      title: "Portaajos en forma de árbol de Navidad",
      headline: "Imprime el portaajos de Navidad",
      description:
        "Un portaajos pequeño de malla en forma de árbol, con ramas en abanico y una estrella dorada. La edición imprimible sigue el tutorial gratis.",
      imageAlt:
        "Ilustración de un portaajos de crochet verde bosque en forma de árbol, con estrella dorada y bayas rojas.",
      benefits: [
        "Un PDF para imprimir y tener junto al ganchillo",
        "El mismo portaajos que este tutorial gratis",
        "Lo entrega Etsy. No se envía nada",
      ],
    },
    fr: {
      title: "Porte-ail en sapin de Noël",
      headline: "Imprimez le porte-ail de Noël",
      description:
        "Un petit porte-ail en filet en forme de sapin, avec des branches en coquille et une étoile dorée. L'édition à imprimer suit le tutoriel gratuit.",
      imageAlt:
        "Illustration d'un porte-ail au crochet vert forêt en forme de sapin, avec une étoile dorée et des baies rouges.",
      benefits: [
        "Un PDF à imprimer et à garder près du crochet",
        "Le même porte-ail que ce tutoriel gratuit",
        "Livré par Etsy. Rien n'est expédié",
      ],
    },
    it: {
      title: "Porta-aglio a forma di albero di Natale",
      headline: "Stampa il porta-aglio di Natale",
      description:
        "Un piccolo porta-aglio a rete a forma di albero, con rami a ventaglio e una stella dorata. L'edizione da stampare segue il tutorial gratuito.",
      imageAlt:
        "Illustrazione di un porta-aglio a uncinetto verde bosco a forma di albero, con stella dorata e bacche rosse.",
      benefits: [
        "Un PDF da stampare e tenere accanto all'uncinetto",
        "Lo stesso porta-aglio di questo tutorial gratuito",
        "Lo consegna Etsy. Non si spedisce nulla",
      ],
    },
  },
};

export function localizePattern(product: PremiumPattern, locale: Locale): PremiumPattern {
  const copy = locale === "en" ? undefined : COPY[product.id]?.[locale];
  if (!copy) return product;
  return { ...product, ...copy };
}
