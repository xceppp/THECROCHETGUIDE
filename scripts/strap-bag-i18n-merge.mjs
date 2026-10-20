import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const esPath = path.join(root, "src/content/i18n/es/how-to-crochet-a-strap-bag.md");
const es = fs.readFileSync(esPath, "utf8");
const esBody = es.slice(es.indexOf("## Cómo mantener"));

function toFr(text) {
  let t = text;
  const pairs = [
    ["## Cómo mantener el conteo de puntos en un rectángulo largo", "## Comment garder le nombre de mailles sur un long rectangle"],
    ["## Cómo se ve un pliegue fallido y cómo arreglarlo antes de coser", "## À quoi ressemble un pli raté, et comment le corriger avant de coudre"],
    ["## El asa: una tira tejida, nunca una cadena desnuda", "## La sangle : une bande travaillée, jamais une chaîne nue"],
    ["## Fijar el asa para que aguante", "## Fixer la sangle pour qu’elle tienne"],
    ["## Cómo se ve un asa fallido y cómo corregirlo antes de terminar", "## À quoi ressemble une sangle ratée, et comment la corriger avant de finir"],
    ["## Ajústalo después de que se estire, no antes", "## Ajustez après l’étirement, pas avant"],
    ["## Cierre opcional", "## Fermeture optionnelle"],
    ["## Escribe el cuerpo plegado antes de hacer el asa", "## Écrivez le corps plié avant de faire la sangle"],
    ["## Solución de problemas", "## Dépannage"],
    ["## Cuidado", "## Entretien"],
    ["## Preguntas frecuentes", "## Foire aux questions"],
    ["## Siguiente", "## Suite"],
    ["punto bajo", "ms"],
    ["puntos bajos", "ms"],
    ["Punto bajo", "Ms"],
    ["Puntos bajos", "Ms"],
    ["filas", "rangs"],
    ["fila", "rang"],
    ["Fila", "Rang"],
    ["Filas", "Rangs"],
    ["ganchillo", "crochet"],
    ["Ganchillo", "Crochet"],
    ["cadena base", "chaîne de fond"],
    ["cadeneta de vuelta", "chaîne de tour"],
    ["cadeneta 1", "chaîne 1"],
    ["cadeneta", "maille en l’air"],
    ["Cadena", "Chaîne"],
    ["cadena", "chaîne"],
    ["asa", "sangle"],
    ["Asa", "Sangle"],
    ["bolso", "sac"],
    ["Bolso", "Sac"],
    ["móvil", "téléphone"],
    ["Móvil", "Téléphone"],
    ["cartera", "portefeuille"],
    ["costura", "couture"],
    ["Costura", "Couture"],
    ["costuras", "coutures"],
    ["pliegue", "pli"],
    ["Pliegue", "Pli"],
    ["abertura", "ouverture"],
    ["Abertura", "Ouverture"],
    ["puntos", "mailles"],
    ["punto", "maille"],
    ["Puntos", "Mailles"],
    ["Punto", "Maille"],
    ["Diagrama", "Diagramme"],
    ["Ilustración", "Illustration"],
    ["tensión", "échantillon"],
    ["Tensión", "Échantillon"],
    ["muestra", "échantillon"],
    ["Muestra", "Échantillon"],
    ["hilo", "fil"],
    ["Hilo", "Fil"],
    ["tejido", "tissu"],
    ["Tejido", "Tissu"],
    ["deshaz", "défais"],
    ["Deshaz", "Défais"],
    ["coser", "coudre"],
    ["Cose", "Cousez"],
    ["cose", "cousez"],
    ["Cosido", "Cousu"],
    ["cosido", "cousu"],
    ["ancho", "largeur"],
    ["Ancho", "Largeur"],
    ["profundidad", "profondeur"],
    ["holgura", "jeu"],
    ["grosor", "épaisseur"],
    ["Grosor", "Épaisseur"],
    ["montón", "pile"],
    ["bandolera", "sac travers"],
    ["hombro", "épaule"],
    ["Hombro", "Épaule"],
    ["caja y la X", "cadre et le X"],
    ["caja y X", "cadre et X"],
    ["punto festón", "point surjeté"],
    ["Punto festón", "Point surjeté"],
    ["hilvana", "bâtis"],
    ["Hilvana", "Bâtis"],
    ["Guía de funda para dispositivos", "Guide pochette appareil"],
    ["guía de funda para dispositivos", "guide pochette appareil"],
    ["funda", "pochette"],
    ["Funda", "Pochette"],
    ["¿", ""],
    ["?", "?"],
  ];
  for (const [a, b] of pairs) t = t.split(a).join(b);
  return t;
}

function toIt(text) {
  let t = text;
  const pairs = [
    ["## Cómo mantener el conteo de puntos en un rectángulo largo", "## Come mantenere il conteggio delle maglie su un rettangolo lungo"],
    ["## Cómo se ve un pliegue fallido y cómo arreglarlo antes de coser", "## Come appare una piega fallita e come sistemarla prima di cucire"],
    ["## El asa: una tira tejida, nunca una cadena desnuda", "## La tracolla: una striscia lavorata, mai una catenella nuda"],
    ["## Fijar el asa para que aguante", "## Fissare la tracolla perché regga"],
    ["## Cómo se ve un asa fallido y cómo corregirlo antes de terminar", "## Come appare una tracolla fallita e come correggerla prima di finire"],
    ["## Ajústalo después de que se estire, no antes", "## Regolala dopo che si è allungata, non prima"],
    ["## Cierre opcional", "## Chiusura opzionale"],
    ["## Escribe el cuerpo plegado antes de hacer el asa", "## Scrivi il corpo piegato prima di fare la tracolla"],
    ["## Solución de problemas", "## Risoluzione problemi"],
    ["## Cuidado", "## Cura"],
    ["## Preguntas frecuentes", "## Domande frequenti"],
    ["## Siguiente", "## Prossimo passo"],
    ["punto bajo", "maglia bassa"],
    ["puntos bajos", "maglie basse"],
    ["Punto bajo", "Maglia bassa"],
    ["Puntos bajos", "Maglie basse"],
    ["filas", "file"],
    ["fila", "fila"],
    ["ganchillo", "uncinetto"],
    ["cadena base", "catenella di base"],
    ["cadeneta de vuelta", "catenella di svolta"],
    ["cadeneta 1", "cat-1"],
    ["cadeneta", "catenella"],
    ["asa", "tracolla"],
    ["Asa", "Tracolla"],
    ["bolso", "borsa"],
    ["Bolso", "Borsa"],
    ["móvil", "telefono"],
    ["cartera", "portafoglio"],
    ["costura", "cucitura"],
    ["pliegue", "piega"],
    ["abertura", "apertura"],
    ["puntos", "maglie"],
    ["punto", "maglia"],
    ["Diagrama", "Diagramma"],
    ["Ilustración", "Illustrazione"],
    ["tensión", "campione"],
    ["muestra", "campione"],
    ["hilo", "filato"],
    ["tejido", "tessuto"],
    ["deshaz", "disfai"],
    ["coser", "cucire"],
    ["Cose", "Cuci"],
    ["ancho", "larghezza"],
    ["profundidad", "profondità"],
    ["holgura", "gioco"],
    ["grosor", "spessore"],
    ["montón", "mucchio"],
    ["bandolera", "tracolla incrociata"],
    ["hombro", "spalla"],
    ["caja y la X", "quadro e la X"],
    ["caja y X", "quadro e X"],
    ["Guía de funda para dispositivos", "Guida custodia dispositivo"],
    ["guía de funda para dispositivos", "guida custodia dispositivo"],
    ["funda", "custodia"],
  ];
  for (const [a, b] of pairs) t = t.split(a).join(b);
  return t;
}

const frHead = fs.readFileSync(
  path.join(root, "src/content/i18n/fr/how-to-crochet-a-strap-bag.md"),
  "utf8",
);
const frOut = frHead.replace("<!-- FR_MARKER -->", toFr(esBody));
fs.writeFileSync(
  path.join(root, "src/content/i18n/fr/how-to-crochet-a-strap-bag.md"),
  frOut,
);

const itHead = `---
title: "Come lavorare a uncinetto una borsa con tracolla (spalla o tracolla incrociata)"
description: "Aggiungi una tracolla a una custodia piegata per una borsa a spalla o tracolla per telefono. Come misurare la tracolla, fissarla in modo che regga e adattarla dopo l’allungamento. Termini USA."
pubDate: 2026-10-12
updatedDate: 2026-10-14
category: patterns
level: beginner
howTo: true
printable: true
draft: false
tags: ["borsa a spalla", "tracolla incrociata", "tracolla", "principiante", "come fare"]
translationOf: how-to-crochet-a-strap-bag
glance:
  time: "Un corpo piegato, una tracolla stretta e la cucitura che la tiene"
  size: "Corpo da ciò che porti; tracolla dal tuo corpo"
  yarn: "Cotone worsted liscio"
  hook: "L’uncinetto che ti dà un tessuto compatto al tuo campione"
  yardage: "Pesa il corpo e la tracolla separatamente"
---

Una tracolla è ciò che trasforma una custodia all’uncinetto in una borsa che puoi indossare. Il corpo è un rettangolo piegato, la stessa costruzione di qualsiasi custodia piatta. La tracolla è dove falliscono le borse. Cucita in un solo punto, si strappa. Fatta alla lunghezza che in tavola sembrava giusta, pende troppo in basso quando la borsa è piena, perché il cotone si allunga sotto il peso e non torna indietro.

Questa pagina copre la lunghezza da spalla e quella da tracolla incrociata, come fissare una tracolla perché regga e come fissarne la lunghezza dopo che ha portato peso.

Termini statunitensi in tutto il testo. La maglia bassa USA è la maglia bassa UK. Vedi la [tabella abbreviazioni](/crochet-abbreviations-chart/) se un termine è nuovo. Le misure sono calcolate da un campione di esempio, non da una borsa finita e indossata; fai un campione e provala carica prima di fissare la tracolla.

## Come misurare ciò che porterà questa borsa

Misura gli oggetti, poi il filato. Una catenella iniziata a occhio va disfatta, e una tracolla cucita a un corpo già della larghezza sbagliata non si salva cucendo più stretto.

#### Metti gli oggetti reali sul tavolo

1. Usa il telefono che porterai, nella custodia che già usa se resterà dentro.
2. Usa il portafoglio allo spessore che ha con le carte dentro.
3. Conta le chiavi solo se vanno nella borsa e non in una tasca.
4. Tieni fuori una bottiglia d’acqua da questa custodia. Una custodia dritta non la terrà. Una [borsa per bottiglia di vino](/how-to-crochet-a-wine-bottle-bag/) o una [custodia per tumbler](/how-to-crochet-a-tumbler-sleeve/) è la costruzione che si restringe.
5. Annota tre numeri prima di cercare un conteggio di maglie: larghezza, spessore e altezza.

#### La larghezza è la faccia chiusa più larga

1. Misura da lato a lato, con l’oggetto chiuso.
2. Su un telefono, la larghezza è il lato corto di quella faccia.
3. Ignora la diagonale stampata su una scatola. Quel numero va da angolo ad angolo ed è più lungo della larghezza.
4. Se lavori la catenella dalla diagonale, la custodia è larga e bassa nelle direzioni sbagliate.

#### Lo spessore è l’intero mucchio

1. Misura davanti-dietro, premuto come starà il mucchio.
2. Non schiacciarlo sotto un libro e non ammucchiarlo all’entro.
3. Una custodia piegata deve aggirare quello spessore ai bordi.
4. Omettere lo spessore è l’errore che fa tirare le cuciture. È la prima riga dell’elenco problemi sotto.

#### L’altezza è il pezzo più alto

1. Misura dall’alto in basso.
2. Includi un clip solo se deve stare dentro la borsa.
3. Il numero di file diventa due facce di questa altezza più un po’ di gioco nella piega.
4. Ecco perché il rettangolo è lungo prima di piegarlo.

<figure class="diagram">
<img src="/diagrams/strap-bag-guide-measure.svg" alt="Due pannelli. Sinistra: un mucchio di tre oggetti con frecce per la larghezza del pezzo più largo, lo spessore dell’intero mucchio e l’altezza del pezzo più alto. Destra: un rettangolo di due facce con piega tratteggiata al centro. La larghezza della catenella è larghezza più spessore più cuciture e gioco. Le file coprono entrambe le facce." width="640" height="420" loading="lazy" decoding="async" />
<figcaption>Diagramma. Prendi larghezza, spessore e altezza da ciò che porterai, poi costruisci il rettangolo da quei tre numeri.</figcaption>
</figure>

#### Controlla l’esempio telefono con il tuo telefono

L’esempio telefono in questa pagina è un telefono 3,0 × 6,0 × 0,35 pollici a 4 maglie per pollice: circa 15 maglie di larghezza e 70 file, piegato in custodia di circa 7,0 pollici di profondità. Quelle cifre appartengono a quel telefono e a quel campione.

1. Quindici maglie a 4 per pollice sono 3,75 pollici di tessuto.
2. I 3,0 pollici di larghezza del telefono più 0,35 di spessore sono 3,35 pollici.
3. Il resto dei 3,75 è il gioco e il margine di cucitura che serve all’apertura.
4. Se il telefono è più largo o più spesso per una custodia, 15 maglie non vanno bene.
5. Moltiplica la tua larghezza-più-spessore-più-gioco per il tuo campione in maglie.

La [guida custodia dispositivo](/how-to-crochet-a-device-case/) scrive quella somma con cucitura e gioco ciascuno a 0,25 pollice. La larghezza telefono di questa pagina è già arrotondata: circa 15 maglie, non una seconda formula.

| Cosa tieni in mano | Cosa fanno 15 maglie |
| --- | --- |
| Il telefono 3,0 × 6,0 × 0,35 pollici, senza custodia extra, a 4 maglie per pollice | Circa 15 maglie e 70 file, custodia circa 7,0 pollici di profondità |
| Un telefono più largo, o lo stesso in custodia | 15 maglie non vanno. Ricalcola larghezza più spessore più gioco |

<div class="warning">

Non tenere 15 perché è stampato qui. Una custodia cambia lo spessore, e lo spessore fa parte della larghezza che la catenella deve coprire.

</div>

#### Controlla l’esempio spalla con il tuo mucchio

L’esempio spalla è un portafoglio da 4,5 pollici in un mucchio da 1,5 pollici: circa 27 maglie di larghezza e 66 file.

1. A 4 maglie per pollice, 27 maglie sono 6,75 pollici, la larghezza disegnata sul diagramma del corpo.
2. Portafoglio più mucchio fanno 6,0 pollici.
3. I restanti 0,75 pollici sono cuciture e gioco.
4. Un secondo portafoglio, o un mucchio da 2 pollici invece di 1,5, chiede una nuova larghezza.
5. Non tenere 27 perché è il numero stampato qui.

#### La profondità raddoppia, perché entrambe le facce sono un pezzo

1. Calcola la profondità dall’altezza, poi raddoppia. Lavori entrambe le facce in un solo rettangolo.
2. L’esempio telefono usa 70 file perché la piega si divida in due facce da 35 file.
3. Al campione di 5 file per pollice indicato con le istruzioni, 35 file sono circa 7 pollici, che coprono un telefono da 6 pollici con margine in piega e apertura.
4. L’esempio spalla usa 66 file per dividere in due facce da 33.
5. Sessantasei file a 5 file per pollice sono 13,2 pollici di tessuto prima della piega, la lunghezza già segnata sul diagramma del corpo.

| Totale file | Facce | Cosa copre a 5 file per pollice |
| --- | --- | --- |
| 70 | 35 e 35 | Circa 7 pollici ciascuna, su un telefono da 6 pollici |
| 66 | 33 e 33 | 13,2 pollici di tessuto prima della piega |
| 69 o 65 | Non si divide in parti uguali | Aggiungi o togli file finché il totale si divide per due |

<div class="warning">

Un totale dispari di file non può dividersi in due facce intere uguali. Se perdi il conteggio e finisci a 69 o 65, aggiungi o togli file finché il totale si divide per due.

</div>

### Misura il campione prima di moltiplicare

#### Campione al centro, non al bordo catenella

1. Lavora un campione piatto con lo stesso filato e l’uncinetto che userai.
2. Misura al centro, non al bordo della catenella.
3. Il [campione uncinetto](/crochet-gauge/) è il metodo completo: quante maglie in 4 pollici, quante file e perché il bordo mente.
4. L’esempio di questa pagina è 4 maglie basse e 5 file per pollice.

| Campione | Cosa diventa una larghezza spalla di 6,75 pollici | Cosa succede al giro superiore |
| --- | --- | --- |
| 4 maglie per pollice | 27 maglie | 27 + 27 = 54 |
| 3,5 maglie per pollice | 6,75 × 3,5, altra catenella | Il doppio di quel nuovo conteggio, non 54 |
| 4,5 maglie per pollice | 27 maglie è più stretto di 6,75 pollici | Il portafoglio dell’esempio non entrerebbe |

<div class="tip">

Se il campione è 3,5 maglie per pollice, una larghezza spalla di 6,75 pollici non sono 27 maglie. Se il campione è 4,5 maglie per pollice, 27 maglie farebbero una borsa più stretta di 6,75 pollici.

</div>

#### Scrivi il campione sulla stessa scheda degli oggetti

1. Scrivi il risultato del campione sulla stessa scheda delle tre misure oggetto.
2. Una sessione successiva non ricorderà se l’uncinetto era quello giusto.
3. Questo campione suppone cotone worsted liscio.
4. Un acrilico peloso perde fibre in una porta e aggrappa il telefono entrando.
5. Le gamme sono sulla [tabella peso filato](/yarn-weight-chart/) e la [tabella uncinetti](/crochet-hook-size-conversion-chart/).
6. Una borsa vuole tessuto più denso di una sciarpa. Se il campione è morbido e vedi buchi grandi tra le maglie, scendi di una misura di uncinetto e misura di nuovo.
7. Non iniziare un corpo da 70 file con un uncinetto non misurato.

<div class="warning">

Un campione morbido copiato per 70 file fa una custodia che si allunga intorno al telefono e una tracolla che cresce la settimana che la indossi. Cambia uncinetto prima della prima catenella.

</div>

### Cosa annotare prima della prima catenella

#### Una scheda, prima di qualsiasi catenella

1. Larghezza, spessore e altezza oggetto.
2. Maglie per pollice e file per pollice del campione.
3. Maglie previste in larghezza, file previste e il numero di fila dove cade la piega, metà delle file.
4. Tipo tracolla, spalla o incrociata, e la lunghezza del nastro quando hai misurato il corpo.
5. Lascia una riga vuota per la lunghezza tracolla dopo che ha portato peso, perché quel secondo numero è quello che cuci.

#### I tre termini che questa pagina usa davvero

1. [Come leggere uno schema uncinetto](/how-to-read-a-crochet-pattern/) vale il tempo se le abbreviazioni sono ancora nuove.
2. In questa pagina servono catenella, maglia bassa (mb) e il fatto che la cat-1 di svolta non è una maglia.
3. La [tabella abbreviazioni](/crochet-abbreviations-chart/) ha il resto, inclusa la tabella USA e UK.
4. La maglia bassa USA è il punto basso.
5. Uno schema UK che dice maglia alta e intende il punto basso non corrisponderà a questi conteggi se segui il nome UK con una maglia alta USA, che è la maglia alta lunga (m.a.l.).

![Una borsa a spalla all’uncinetto rosa polvere con tracolla lunga](../../assets/articles/how-to-crochet-a-strap-bag-thumb.png)

## Il corpo: un rettangolo piegato, dimensionato a ciò che porti

![Il corpo è un rettangolo piegato una volta. La tracolla è una striscia separata.](../../assets/articles/strap-bag-body.jpg "Illustrazione. Il corpo è un rettangolo piegato una volta. La tracolla è una striscia separata.")

![Una borsa all’uncinetto piegata con tracolla larga](../../assets/articles/strap-bag-illustration.jpg "Illustrazione. La tracolla è una striscia lavorata cucita alla borsa.")

Il corpo è un rettangolo a maglia bassa piegato a metà e cucito sui lati, aperto in alto, con un giro intorno all’apertura per rinforzarla. Quel metodo completo, misurare il contenuto, aggiungere lo spessore del mucchio alla larghezza e mantenere il conteggio onesto su molte file, è il metodo custodia piegata della [guida custodia dispositivo](/how-to-crochet-a-device-case/). Lavora il corpo alla misura che ti serve.

#### Scegli il corpo in base a ciò che porti

1. **Una tracolla incrociata per telefono** usa una custodia piccola dimensionata intorno a un telefono. Ogni faccia copre la larghezza del telefono più il suo spessore, più un po’ di gioco e le cuciture. Per un telefono 3,0 × 6,0 × 0,35 pollici a 4 maglie per pollice, sono circa 15 maglie di larghezza e 70 file, piegato in custodia di circa 7,0 pollici di profondità.
2. **Una borsa a spalla** usa un corpo più largo dimensionato intorno a un mucchio piccolo: telefono, portafoglio sottile, chiavi. Misura l’oggetto più largo e lo spessore dell’intero mucchio. Per un portafoglio da 4,5 pollici in un mucchio da 1,5 pollici, sono circa 27 maglie di larghezza e 66 file.

#### Lavora il giro di apertura dopo le cuciture

1. Dopo la cucitura, unisci il filato a una cucitura laterale.
2. Lavora un giro di maglia bassa intorno a entrambi i bordi superiori.
3. Sulla borsa spalla sono 27 sull’ultima fila e 27 sulla catenella di base, 54 maglie.
4. Questo giro impedisce all’apertura di allungarsi e dà alla tracolla qualcosa di solido dove ancorarsi.

<figure class="diagram">
<img src="/diagrams/shoulder-bag-step-2.svg" alt="Disegnato in scala. Un pezzo piatto di 27 mb, 6,75 pollici di larghezza e 66 file, 13,2 pollici di altezza, piegato sulla linea tratteggiata in tasca. Cuci entrambi i lati, poi lavora 27 mb lungo la fila 66 e 27 lungo la catenella di base." width="480" height="547" loading="lazy" decoding="async" />
<figcaption>Diagramma. Il corpo è un rettangolo piegato; il giro superiore unisce entrambi i bordi e rinforza l’apertura.</figcaption>
</figure>

<!-- IT_MARKER -->
`;

fs.writeFileSync(
  path.join(root, "src/content/i18n/it/how-to-crochet-a-strap-bag.md"),
  itHead.replace("<!-- IT_MARKER -->", toIt(esBody)),
);

console.log("Merged FR and IT strap-bag translations.");
