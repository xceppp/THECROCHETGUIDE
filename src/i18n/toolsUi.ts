import { PATTERN_QUESTIONS } from "../lib/patternQuiz";
import type { Locale } from "./locales";

/**
 * Visible strings for the three practice tools (stitch counter, gauge
 * calculator, pattern practice). Templates use `{name}` placeholders that the
 * client scripts fill in. English must stay word-for-word identical to the
 * strings in `src/lib/gaugeMath.ts` and `src/lib/patternQuiz.ts`.
 */
const en = {
  eyebrow: "Charts and tools",

  "counter.title": "Crochet Stitch Counter",
  "counter.description":
    "Count crochet stitches on your phone. Increase, decrease, and reset. Nothing is saved to an account.",
  "counter.heading": "Stitch counter",
  "counter.intro":
    "Tap once per finished stitch. The loop still on the hook is not a stitch, and a turning chain counts only when the pattern says it does. The number stays in this browser tab. Closing the tab clears it.",
  "counter.decrease": "Decrease",
  "counter.increase": "Increase",
  "counter.reset": "Reset",
  "counter.useBefore": "Use it with the",
  "counter.useRectangle": "15-stitch practice rectangle",
  "counter.useOr": "or the",
  "counter.useTurning": "turning-chain check",
  "counter.useAfter": ".",

  "gauge.title": "Crochet Gauge Calculator",
  "gauge.description":
    "Compare your swatch with a pattern gauge and see the predicted width. The result is arithmetic, not a measurement of the finished piece.",
  "gauge.heading": "Crochet gauge calculator",
  "gauge.intro":
    "This page turns two stitch counts into a predicted width. It assumes the gauge stays the same across the piece. It does not replace a tape measure, and it does not know your row gauge.",
  "gauge.patternStitches": "Pattern stitches in the window",
  "gauge.actualStitches": "Your swatch stitches in the same window",
  "gauge.window": "Window, in inches",
  "gauge.windowDefault": "4",
  "gauge.stitchCount": "Stitch count to predict, if you have one",
  "gauge.desiredWidth": "Or a width in inches you want",
  "gauge.calculate": "Calculate",
  "gauge.exampleBefore": "Worked check, already on the",
  "gauge.exampleLink": "gauge lesson",
  "gauge.exampleAfter":
    ": 16 stitches in the pattern and 20 on your swatch, both over 4 inches. Sixteen of your stitches are 3.2 inches wide. The pattern expected 4 inches. That fabric is 20 percent narrower. Try a larger hook and swatch again.",
  "gauge.match":
    "Your stitch gauge matches the pattern over that window. Width should agree if the gauge holds.",
  "gauge.narrower":
    "The same stitch count comes out about {pct} percent narrower than the pattern. Try a larger hook, then measure a new swatch.",
  "gauge.wider":
    "The same stitch count comes out about {pct} percent wider than the pattern. Try a smaller hook, then measure a new swatch.",
  "gauge.widths":
    "Those stitches are about {predicted} inches wide at your gauge. The pattern gauge would make them about {pattern} inches.",
  "gauge.stitches":
    "At your gauge that width needs about {stitches} stitches. The pattern gauge would use about {patternStitches}.",
  "gauge.rowNote": "Row height is a separate count. This result does not include it.",
  "gauge.err.missing": "Enter the pattern gauge, your swatch gauge, and the window in inches.",
  "gauge.err.positive": "Gauge and the measuring window have to be numbers greater than zero.",
  "gauge.err.range": "That number is outside the range this page will calculate.",
  "gauge.err.stitchCount": "Stitch count has to be a number greater than zero.",
  "gauge.err.width": "Width has to be a number of inches greater than zero.",

  "practice.title": "Crochet Pattern Practice",
  "practice.description":
    "Five questions on US abbreviations, repeats, and stitch counts, with the reason after each answer.",
  "practice.heading": "Pattern practice",
  "practice.introBefore": "US terms. These questions use the same counts as the",
  "practice.introLink": "pattern-reading lesson",
  "practice.introAfter": ". A different pattern can count its turning chain differently.",
  "practice.check": "Check this question",
  "practice.chooseFirst": "Choose an answer first.",
  "practice.correct": "That matches.",
  "practice.wrong": "Not this one.",
  "practice.finish": "Score all five",
  "practice.scoreDone": "{correct} of {total} match. The note under each question is the reason.",
  "practice.scoreIncomplete": "Answer every question first. {answered} of {total} are marked.",

  "list.heading": "Practice tools",
  "list.gauge": "Gauge calculator",
  "list.gaugeNote": ". Predicted width from your swatch. Not a measurement of the finished piece.",
  "list.counter": "Stitch counter",
  "list.counterNote": ". Increase, decrease, and reset. Nothing is stored in an account.",
  "list.practice": "Pattern practice",
  "list.practiceNote": ". Five questions on abbreviations, repeats, and stitch counts.",
};

export type ToolKey = keyof typeof en;
type ToolStrings = Record<ToolKey, string>;

const es: ToolStrings = {
  eyebrow: "Tablas y herramientas",

  "counter.title": "Contador de puntos de crochet",
  "counter.description":
    "Cuenta puntos de crochet en el teléfono. Suma, resta y reinicia. No se guarda nada en ninguna cuenta.",
  "counter.heading": "Contador de puntos",
  "counter.intro":
    "Toca una vez por cada punto terminado. La lazada que queda en el gancho no es un punto, y la cadena de subida solo cuenta cuando el patrón lo dice. El número se queda en esta pestaña del navegador. Al cerrarla, se borra.",
  "counter.decrease": "Restar",
  "counter.increase": "Sumar",
  "counter.reset": "Reiniciar",
  "counter.useBefore": "Úsalo con el",
  "counter.useRectangle": "rectángulo de práctica de 15 puntos",
  "counter.useOr": "o con la",
  "counter.useTurning": "comprobación de la cadena de subida",
  "counter.useAfter": ".",

  "gauge.title": "Calculadora de calibre de crochet",
  "gauge.description":
    "Compara tu muestra con el calibre del patrón y mira el ancho previsto. El resultado es aritmética, no una medida de la pieza terminada.",
  "gauge.heading": "Calculadora de calibre",
  "gauge.intro":
    "Esta página convierte dos conteos de puntos en un ancho previsto. Supone que el calibre se mantiene igual en toda la pieza. No reemplaza a la cinta métrica y no conoce tu calibre de filas.",
  "gauge.patternStitches": "Puntos del patrón en la ventana",
  "gauge.actualStitches": "Puntos de tu muestra en la misma ventana",
  "gauge.window": "Ventana, en centímetros",
  "gauge.windowDefault": "10",
  "gauge.stitchCount": "Número de puntos que quieres calcular, si lo tienes",
  "gauge.desiredWidth": "O el ancho que quieres, en centímetros",
  "gauge.calculate": "Calcular",
  "gauge.exampleBefore": "Un ejemplo, con la explicación completa en la",
  "gauge.exampleLink": "lección de calibre",
  "gauge.exampleAfter":
    ": 16 puntos en el patrón y 20 en tu muestra, ambos en 10 cm. Dieciséis de tus puntos miden 8 cm de ancho. El patrón esperaba 10 cm. Esa tela es un 20 por ciento más estrecha. Prueba con un gancho más grande y haz otra muestra.",
  "gauge.match":
    "Tu calibre de puntos coincide con el del patrón en esa ventana. El ancho debería coincidir si el calibre se mantiene.",
  "gauge.narrower":
    "El mismo número de puntos sale aproximadamente un {pct} por ciento más estrecho que en el patrón. Prueba con un gancho más grande y mide una muestra nueva.",
  "gauge.wider":
    "El mismo número de puntos sale aproximadamente un {pct} por ciento más ancho que en el patrón. Prueba con un gancho más pequeño y mide una muestra nueva.",
  "gauge.widths":
    "Esos puntos miden unos {predicted} cm de ancho con tu calibre. Con el calibre del patrón medirían unos {pattern} cm.",
  "gauge.stitches":
    "Con tu calibre, ese ancho necesita unos {stitches} puntos. Con el calibre del patrón serían unos {patternStitches}.",
  "gauge.rowNote": "La altura de las filas es un conteo aparte. Este resultado no la incluye.",
  "gauge.err.missing": "Escribe el calibre del patrón, el de tu muestra y la ventana en centímetros.",
  "gauge.err.positive": "El calibre y la ventana de medida tienen que ser números mayores que cero.",
  "gauge.err.range": "Ese número está fuera del rango que calcula esta página.",
  "gauge.err.stitchCount": "El número de puntos tiene que ser mayor que cero.",
  "gauge.err.width": "El ancho tiene que ser un número de centímetros mayor que cero.",

  "practice.title": "Práctica de patrones de crochet",
  "practice.description":
    "Cinco preguntas sobre abreviaturas, repeticiones y conteos de puntos, con la razón después de cada respuesta.",
  "practice.heading": "Práctica de patrones",
  "practice.introBefore":
    "Las preguntas usan abreviaturas en español (pb = punto bajo, sc en EE. UU.) y los mismos conteos que la",
  "practice.introLink": "lección de lectura de patrones",
  "practice.introAfter": ". Otro patrón puede contar su cadena de subida de otra forma.",
  "practice.check": "Comprobar esta pregunta",
  "practice.chooseFirst": "Elige primero una respuesta.",
  "practice.correct": "Es correcto.",
  "practice.wrong": "Esta no.",
  "practice.finish": "Puntuar las cinco",
  "practice.scoreDone": "{correct} de {total} correctas. La nota bajo cada pregunta explica la razón.",
  "practice.scoreIncomplete": "Responde primero todas las preguntas. Hay {answered} de {total} marcadas.",

  "list.heading": "Herramientas de práctica",
  "list.gauge": "Calculadora de calibre",
  "list.gaugeNote": ". Ancho previsto a partir de tu muestra. No es una medida de la pieza terminada.",
  "list.counter": "Contador de puntos",
  "list.counterNote": ". Suma, resta y reinicia. No se guarda nada en ninguna cuenta.",
  "list.practice": "Práctica de patrones",
  "list.practiceNote": ". Cinco preguntas sobre abreviaturas, repeticiones y conteos de puntos.",
};

const fr: ToolStrings = {
  eyebrow: "Tableaux et outils",

  "counter.title": "Compteur de mailles au crochet",
  "counter.description":
    "Comptez vos mailles au crochet sur votre téléphone. Ajoutez, retirez, remettez à zéro. Rien n’est enregistré dans un compte.",
  "counter.heading": "Compteur de mailles",
  "counter.intro":
    "Touchez une fois par maille terminée. La boucle restée sur le crochet n’est pas une maille, et la chaînette de montée ne compte que si le modèle le précise. Le nombre reste dans cet onglet du navigateur. Fermer l’onglet l’efface.",
  "counter.decrease": "Retirer",
  "counter.increase": "Ajouter",
  "counter.reset": "Remettre à zéro",
  "counter.useBefore": "Utilisez-le avec le",
  "counter.useRectangle": "rectangle d’entraînement de 15 mailles",
  "counter.useOr": "ou la",
  "counter.useTurning": "vérification de la chaînette de montée",
  "counter.useAfter": ".",

  "gauge.title": "Calculateur d’échantillon au crochet",
  "gauge.description":
    "Comparez votre échantillon à celui du modèle et voyez la largeur prévue. Le résultat est un calcul, pas une mesure de l’ouvrage fini.",
  "gauge.heading": "Calculateur d’échantillon",
  "gauge.intro":
    "Cette page transforme deux comptes de mailles en largeur prévue. Elle suppose que l’échantillon reste le même sur tout l’ouvrage. Elle ne remplace pas un mètre ruban et ne connaît pas votre échantillon en rangs.",
  "gauge.patternStitches": "Mailles du modèle dans la fenêtre",
  "gauge.actualStitches": "Mailles de votre échantillon dans la même fenêtre",
  "gauge.window": "Fenêtre, en centimètres",
  "gauge.windowDefault": "10",
  "gauge.stitchCount": "Nombre de mailles à prévoir, si vous en avez un",
  "gauge.desiredWidth": "Ou la largeur voulue, en centimètres",
  "gauge.calculate": "Calculer",
  "gauge.exampleBefore": "Un exemple, expliqué en détail dans la",
  "gauge.exampleLink": "leçon sur l’échantillon",
  "gauge.exampleAfter":
    " : 16 mailles dans le modèle et 20 sur votre échantillon, toutes deux sur 10 cm. Seize de vos mailles mesurent 8 cm de large. Le modèle prévoyait 10 cm. Ce tissu est 20 pour cent plus étroit. Essayez un crochet plus gros et refaites un échantillon.",
  "gauge.match":
    "Votre échantillon en mailles correspond à celui du modèle sur cette fenêtre. La largeur devrait concorder si l’échantillon se maintient.",
  "gauge.narrower":
    "Le même nombre de mailles ressort environ {pct} pour cent plus étroit que le modèle. Essayez un crochet plus gros, puis mesurez un nouvel échantillon.",
  "gauge.wider":
    "Le même nombre de mailles ressort environ {pct} pour cent plus large que le modèle. Essayez un crochet plus fin, puis mesurez un nouvel échantillon.",
  "gauge.widths":
    "Ces mailles font environ {predicted} cm de large à votre échantillon. À l’échantillon du modèle, elles feraient environ {pattern} cm.",
  "gauge.stitches":
    "À votre échantillon, cette largeur demande environ {stitches} mailles. À l’échantillon du modèle, il en faudrait environ {patternStitches}.",
  "gauge.rowNote": "La hauteur des rangs est un compte à part. Ce résultat ne l’inclut pas.",
  "gauge.err.missing":
    "Saisissez l’échantillon du modèle, celui de votre échantillon et la fenêtre en centimètres.",
  "gauge.err.positive":
    "L’échantillon et la fenêtre de mesure doivent être des nombres supérieurs à zéro.",
  "gauge.err.range": "Ce nombre sort de la plage que cette page calcule.",
  "gauge.err.stitchCount": "Le nombre de mailles doit être supérieur à zéro.",
  "gauge.err.width": "La largeur doit être un nombre de centimètres supérieur à zéro.",

  "practice.title": "Pratique des modèles au crochet",
  "practice.description":
    "Cinq questions sur les abréviations, les répétitions et les comptes de mailles, avec l’explication après chaque réponse.",
  "practice.heading": "Pratique des modèles",
  "practice.introBefore":
    "Les questions utilisent les abréviations françaises (ms = maille serrée, sc en anglais américain) et les mêmes comptes que la",
  "practice.introLink": "leçon de lecture des modèles",
  "practice.introAfter": ". Un autre modèle peut compter sa chaînette de montée autrement.",
  "practice.check": "Vérifier cette question",
  "practice.chooseFirst": "Choisissez d’abord une réponse.",
  "practice.correct": "C’est juste.",
  "practice.wrong": "Pas celle-ci.",
  "practice.finish": "Noter les cinq",
  "practice.scoreDone": "{correct} sur {total} justes. La note sous chaque question donne la raison.",
  "practice.scoreIncomplete":
    "Répondez d’abord à toutes les questions. {answered} sur {total} sont cochées.",

  "list.heading": "Outils d’entraînement",
  "list.gauge": "Calculateur d’échantillon",
  "list.gaugeNote":
    ". Largeur prévue d’après votre échantillon. Ce n’est pas une mesure de l’ouvrage fini.",
  "list.counter": "Compteur de mailles",
  "list.counterNote": ". Ajouter, retirer, remettre à zéro. Rien n’est enregistré dans un compte.",
  "list.practice": "Pratique des modèles",
  "list.practiceNote":
    ". Cinq questions sur les abréviations, les répétitions et les comptes de mailles.",
};

const it: ToolStrings = {
  eyebrow: "Tabelle e strumenti",

  "counter.title": "Contatore maglie all’uncinetto",
  "counter.description":
    "Conta le maglie all’uncinetto sul telefono. Aggiungi, togli e azzera. Non viene salvato nulla in un account.",
  "counter.heading": "Contatore maglie",
  "counter.intro":
    "Tocca una volta per ogni maglia finita. L’asola rimasta sull’uncinetto non è una maglia, e la catenella di svolta conta solo se lo schema lo dice. Il numero resta in questa scheda del browser. Chiudendo la scheda si cancella.",
  "counter.decrease": "Togli",
  "counter.increase": "Aggiungi",
  "counter.reset": "Azzera",
  "counter.useBefore": "Usalo con il",
  "counter.useRectangle": "rettangolo di prova da 15 maglie",
  "counter.useOr": "o con il",
  "counter.useTurning": "controllo della catenella di svolta",
  "counter.useAfter": ".",

  "gauge.title": "Calcolatore del campione all’uncinetto",
  "gauge.description":
    "Confronta il tuo campione con quello dello schema e vedi la larghezza prevista. Il risultato è un calcolo, non una misura del lavoro finito.",
  "gauge.heading": "Calcolatore del campione",
  "gauge.intro":
    "Questa pagina trasforma due conteggi di maglie in una larghezza prevista. Presuppone che il campione resti uguale su tutto il lavoro. Non sostituisce il metro da sarta e non conosce il tuo campione in righe.",
  "gauge.patternStitches": "Maglie dello schema nella finestra",
  "gauge.actualStitches": "Maglie del tuo campione nella stessa finestra",
  "gauge.window": "Finestra, in centimetri",
  "gauge.windowDefault": "10",
  "gauge.stitchCount": "Numero di maglie da prevedere, se ne hai uno",
  "gauge.desiredWidth": "Oppure la larghezza che vuoi, in centimetri",
  "gauge.calculate": "Calcola",
  "gauge.exampleBefore": "Un esempio, spiegato per intero nella",
  "gauge.exampleLink": "lezione sul campione",
  "gauge.exampleAfter":
    ": 16 maglie nello schema e 20 nel tuo campione, entrambe su 10 cm. Sedici delle tue maglie misurano 8 cm di larghezza. Lo schema prevedeva 10 cm. Quel tessuto è più stretto del 20 per cento. Prova un uncinetto più grande e rifai il campione.",
  "gauge.match":
    "Il tuo campione in maglie coincide con quello dello schema in quella finestra. La larghezza dovrebbe corrispondere se il campione si mantiene.",
  "gauge.narrower":
    "Lo stesso numero di maglie risulta più stretto dello schema di circa il {pct} per cento. Prova un uncinetto più grande, poi misura un nuovo campione.",
  "gauge.wider":
    "Lo stesso numero di maglie risulta più largo dello schema di circa il {pct} per cento. Prova un uncinetto più piccolo, poi misura un nuovo campione.",
  "gauge.widths":
    "Quelle maglie misurano circa {predicted} cm di larghezza con il tuo campione. Con il campione dello schema misurerebbero circa {pattern} cm.",
  "gauge.stitches":
    "Con il tuo campione quella larghezza richiede circa {stitches} maglie. Con il campione dello schema ne servirebbero circa {patternStitches}.",
  "gauge.rowNote": "L’altezza delle righe è un conteggio a parte. Questo risultato non la include.",
  "gauge.err.missing":
    "Inserisci il campione dello schema, quello del tuo campione e la finestra in centimetri.",
  "gauge.err.positive": "Il campione e la finestra di misura devono essere numeri maggiori di zero.",
  "gauge.err.range": "Quel numero è fuori dall’intervallo che questa pagina calcola.",
  "gauge.err.stitchCount": "Il numero di maglie deve essere maggiore di zero.",
  "gauge.err.width": "La larghezza deve essere un numero di centimetri maggiore di zero.",

  "practice.title": "Pratica schemi all’uncinetto",
  "practice.description":
    "Cinque domande su abbreviazioni, ripetizioni e conteggi di maglie, con la spiegazione dopo ogni risposta.",
  "practice.heading": "Pratica schemi",
  "practice.introBefore":
    "Le domande usano le abbreviazioni italiane (mb = maglia bassa, sc nei termini USA) e gli stessi conteggi della",
  "practice.introLink": "lezione sulla lettura degli schemi",
  "practice.introAfter": ". Un altro schema può contare la catenella di svolta in modo diverso.",
  "practice.check": "Verifica questa domanda",
  "practice.chooseFirst": "Scegli prima una risposta.",
  "practice.correct": "Esatto.",
  "practice.wrong": "Non è questa.",
  "practice.finish": "Valuta tutte e cinque",
  "practice.scoreDone": "{correct} su {total} esatte. La nota sotto ogni domanda spiega il perché.",
  "practice.scoreIncomplete": "Rispondi prima a tutte le domande. {answered} su {total} sono segnate.",

  "list.heading": "Strumenti di pratica",
  "list.gauge": "Calcolatore del campione",
  "list.gaugeNote": ". Larghezza prevista dal tuo campione. Non è una misura del lavoro finito.",
  "list.counter": "Contatore maglie",
  "list.counterNote": ". Aggiungi, togli e azzera. Non viene salvato nulla in un account.",
  "list.practice": "Pratica schemi",
  "list.practiceNote": ". Cinque domande su abbreviazioni, ripetizioni e conteggi di maglie.",
};

export const TOOLS_UI: Record<Locale, ToolStrings> = { en, es, fr, it };

export function toolT(locale: Locale, key: ToolKey): string {
  return TOOLS_UI[locale]?.[key] ?? en[key];
}

/** Decimal separator used when showing calculated numbers. */
export const TOOL_DECIMAL: Record<Locale, string> = { en: ".", es: ",", fr: ",", it: "," };

const GAUGE_ERROR_KEYS: ToolKey[] = [
  "gauge.err.missing",
  "gauge.err.positive",
  "gauge.err.range",
  "gauge.err.stitchCount",
  "gauge.err.width",
];

/** Maps each English error from `gaugeAdvice` to its text in `locale`. */
export function gaugeErrorMessages(locale: Locale): Record<string, string> {
  return Object.fromEntries(GAUGE_ERROR_KEYS.map((key) => [en[key], toolT(locale, key)]));
}

export type QuizText = { prompt: string; options: string[]; why: string };

/** Question text only; answers stay in `PATTERN_QUESTIONS` and share its order. */
const QUIZ_TEXT: Record<Locale, QuizText[]> = {
  en: PATTERN_QUESTIONS.map(({ prompt, options, why }) => ({ prompt, options, why })),
  es: [
    {
      prompt: "En los patrones de EE. UU., ¿qué es sc?",
      options: [
        "El punto corto y denso (punto bajo)",
        "El punto alto que los patrones británicos llaman treble",
        "Un punto deslizado",
      ],
      why: "El single crochet (sc) de EE. UU. es el punto corto: en español, punto bajo (pb). Un patrón británico llama a ese mismo punto double crochet.",
    },
    {
      prompt: "Una fila termina con (10 pb). ¿Qué significa?",
      options: [
        "Haz 10 puntos bajos más",
        "Deberías tener 10 puntos bajos terminados",
        "Haz 10 cadenas",
      ],
      why: "El número entre paréntesis es un control. No es otra instrucción que trabajar.",
    },
    {
      prompt:
        "Haz 11 cadenas. Punto bajo en la segunda cadena desde el gancho y en cada cadena hasta el final. ¿Cuántos puntos bajos?",
      options: ["11", "10", "9"],
      why: "Once cadenas, y se salta la más cercana al gancho. 11 menos 1 son 10. La lazada del gancho no es un punto extra.",
    },
    {
      prompt:
        "[1 pb en el siguiente punto, 2 pb en el siguiente punto] 3 veces: ¿cuántos puntos de la fila anterior usa y cuántos puntos nuevos hace?",
      options: ["Usa 6 y hace 9", "Usa 9 y hace 6", "Usa 3 y hace 3"],
      why: "Cada repetición usa 2 puntos de la fila anterior y hace 3. Tres repeticiones usan 6 y hacen 9.",
    },
    {
      prompt:
        "En las filas de práctica de punto bajo de este sitio, ¿la cadena-1 cuenta como punto?",
      options: ["No. Solo da altura.", "Sí. Siempre, en todos los patrones.", "Solo en la primera fila."],
      why: "En esas filas de práctica la cadena-1 no cuenta. El patrón de otra persona puede decir que su cadena de subida sí cuenta. Lee esa nota.",
    },
  ],
  fr: [
    {
      prompt: "Dans les modèles américains, qu’est-ce que sc ?",
      options: [
        "La maille courte et dense (maille serrée)",
        "La maille haute que les modèles britanniques appellent treble",
        "Une maille coulée",
      ],
      why: "Le single crochet (sc) américain est la maille courte : en français, la maille serrée (ms). Un modèle britannique appelle cette même maille double crochet.",
    },
    {
      prompt: "Un rang se termine par (10 ms). Qu’est-ce que cela veut dire ?",
      options: [
        "Faire 10 mailles serrées de plus",
        "Vous devez avoir 10 mailles serrées terminées",
        "Faire 10 mailles en l’air",
      ],
      why: "Le nombre entre parenthèses est un point de contrôle. Ce n’est pas une instruction de plus à exécuter.",
    },
    {
      prompt:
        "Faites 11 mailles en l’air. Une maille serrée dans la deuxième maille en l’air à partir du crochet, puis dans chaque maille en l’air jusqu’au bout. Combien de mailles serrées ?",
      options: ["11", "10", "9"],
      why: "Onze mailles en l’air, en sautant celle qui est la plus proche du crochet. 11 moins 1 font 10. La boucle sur le crochet n’est pas une maille de plus.",
    },
    {
      prompt:
        "[1 ms dans la maille suivante, 2 ms dans la maille suivante] 3 fois : combien de mailles du rang précédent sont utilisées, et combien de nouvelles mailles sont faites ?",
      options: ["6 utilisées et 9 faites", "9 utilisées et 6 faites", "3 utilisées et 3 faites"],
      why: "Chaque répétition utilise 2 mailles du rang précédent et en fait 3. Trois répétitions en utilisent 6 et en font 9.",
    },
    {
      prompt:
        "Sur les rangs d’entraînement en mailles serrées de ce site, la maille en l’air de montée compte-t-elle comme une maille ?",
      options: [
        "Non. Elle ne donne que la hauteur.",
        "Oui. Toujours, dans tous les modèles.",
        "Seulement au premier rang.",
      ],
      why: "Pour ces rangs d’entraînement, la maille en l’air de montée ne compte pas. Le modèle d’un autre créateur peut indiquer que sa chaînette de montée compte. Lisez cette note.",
    },
  ],
  it: [
    {
      prompt: "Negli schemi USA, che cos’è sc?",
      options: [
        "La maglia corta e compatta (maglia bassa)",
        "La maglia alta che gli schemi britannici chiamano treble",
        "Una maglia bassissima",
      ],
      why: "Il single crochet (sc) americano è la maglia corta: in italiano, la maglia bassa (mb). Uno schema britannico chiama questa stessa maglia double crochet.",
    },
    {
      prompt: "Una riga finisce con (10 mb). Che cosa significa?",
      options: [
        "Lavora altre 10 maglie basse",
        "Dovresti avere 10 maglie basse finite",
        "Fai 10 catenelle",
      ],
      why: "Il numero tra parentesi è un controllo. Non è un’altra istruzione da lavorare.",
    },
    {
      prompt:
        "Avvia 11 catenelle. Maglia bassa nella seconda catenella dall’uncinetto e in ogni catenella fino alla fine. Quante maglie basse?",
      options: ["11", "10", "9"],
      why: "Undici catenelle, saltando quella più vicina all’uncinetto. 11 meno 1 fa 10. L’asola sull’uncinetto non è una maglia in più.",
    },
    {
      prompt:
        "[1 mb nella maglia successiva, 2 mb nella maglia successiva] 3 volte: quante maglie della riga precedente usa, e quante nuove ne fa?",
      options: ["Ne usa 6 e ne fa 9", "Ne usa 9 e ne fa 6", "Ne usa 3 e ne fa 3"],
      why: "Ogni ripetizione usa 2 maglie della riga precedente e ne fa 3. Tre ripetizioni ne usano 6 e ne fanno 9.",
    },
    {
      prompt: "Nelle righe di prova a maglia bassa di questo sito, la catenella-1 conta come maglia?",
      options: ["No. Serve solo per l’altezza.", "Sì. Sempre, in ogni schema.", "Solo nella prima riga."],
      why: "In quelle righe di prova la catenella-1 non conta. Lo schema di un altro autore può dire che la sua catenella di svolta conta. Leggi quella nota.",
    },
  ],
};

export function quizText(locale: Locale): QuizText[] {
  return QUIZ_TEXT[locale] ?? QUIZ_TEXT.en;
}
