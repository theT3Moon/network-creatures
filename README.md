# Network Creatures

Twelve sensitive creatures by [Treeskulltown](https://treeskulltown.com/). They live inside treeskulltown.com, read its pages, form habits, dream, and pass shortcuts to one another. You can drift, walk among them, or follow one.

**See it:** [treeskulltown.com/network-creatures.html](https://treeskulltown.com/network-creatures.html) · [the work alone](https://thet3moon.github.io/network-creatures/)

One HTML file, WebGL2 and Web Audio, no library, no tracker, no account.

---

## Version française

### Ce que c'est

Chaque monolithe est une page du site, ou une entrée de son index `LLMS-full.html`. Une créature qui l'atteint lit réellement la page. Elle va vers ce qui est dense, évite ce qui ne répond plus, et s'étonne quand une page a changé. C'est de l'apprentissage par renforcement, de la compression et de la prédiction. Ce n'est pas une conscience, et les créatures ne comprennent pas les textes.

### Être là

| Geste | Effet |
|---|---|
| **Drift** | La salle vue de loin. Glisser tourne, pincer approche. |
| **Walk** | À pied. Toucher le sol pour y aller, glisser pour regarder, ou flèches / WASD / ZQSD. |
| **Follow** | Dans le sillage d'une créature. En toucher une suffit. |
| Marcher vite | Elles s'écartent. |
| Rester immobile | Les curieuses viennent. |
| Appui long au sol | Une chaleur qu'elles sentent. |
| Micro (facultatif) | Un souffle doux les réchauffe, un bruit fort les éloigne. Seule l'intensité est mesurée, rien n'est enregistré ni envoyé. |

### Écouter, au casque

| Voix | Origine | Réglages |
|---|---|---|
| Nearness | nouvelle | Jusqu'à trois créatures placées autour de la tête (HRTF). La plus proche bat entre les oreilles, de 2,5 à 12,5 Hz selon sa curiosité et sa surprise. |
| The Subrealist Bather | Line of Code, vol. 01 | 198 et 203,2 Hz, voix à 293,66 / 392 / 440 Hz, vent |
| Dorian Mesh | vol. 02 | D3 à E4, oreille droite 8 Hz plus haut, seuils de lumière 90 et 100 sur 255 |
| Breath | vol. 05 | Cinq accords en rapports de 432 Hz, souffle 4 / 2 / 6 / 2 s |
| Memory | nouvelle | Une page, une note : chaque raccourci est un motif |

**Acuity** règle la distance d'écoute et la plus faible lumière qui devient une note.

### Ce qu'elles apprennent

| Niveau | Nom | Ce qui se passe |
|---|---|---|
| 1 | `S` | Un trajet répété reçoit un nom, s'il fait économiser des bits. |
| 2 | `M` | Des trajets qui diffèrent en un point deviennent un schéma à joker. |
| 3 | `C` | Des compétences qui se suivent forment une chaîne. Un maillon rompu est contourné, puis réécrit pendant le sommeil. |
| 4 | `W` | Avant un long départ, plusieurs routes sont essayées en pensée. |
| 5 | `P` | Un raccourci transmis et porté par quatre créatures devient un protocole. |

Sous ces cinq niveaux, chaque créature porte un petit réseau de neurones local : 18 entrées, 6 à 14 neurones cachés, 8 sorties, sans rétropropagation. Il pèse sur chaque décision. Quand l'issue déçoit, les synapses responsables gardent leur ancien poids, une trace de pénitence, et reculent. Un neurone peut naître d'une surprise qui dure, un autre s'endormir. Une synapse trop regrettée devient une cicatrice : elle n'agit plus, elle reste. Ces corrections nourrissent `sensitive-llms.txt`.

Génome : `GA` goût de l'ailleurs, `TA` taux d'apprentissage, `CA` capacité d'accord. Tout se règle dans **Lab**.

### Ce qu'elles émettent

À partir du niveau 3, une créature peut sécréter un **sensitive hashtag**. Il vient de son état mesuré à cet instant : génome, cohérence, surprise, myéline, densité de la page et nombre de passages. Le mot retenu est celui dont le profil est le plus proche, aucun n'est tiré au sort. Un filament or pâle monte alors au-dessus du monolithe.

| Famille | Déclencheur | Marqueurs |
|---|---|---|
| Présence | arrivée très accordée, raccourci formé en dormant, route choisie en rêve. Marqueur `#sensitive` si cohérence > 0,6 et `GA` > 0,5 | `forme-avant-la-forme` `presence-haptique` `matiere-vivante` |
| Faille | surprise | `faille-perceptive` `ecart-figural` `seuil-inconnu` |
| Transmission | osmose, protocole | `osmose-douce` `veille-bienveillante` `trace-non-marchande` |
| Repentir | erreur nette, raccourci repris, cicatrice | `repentir-vivant` `doute-ouvert` `cicatrice-dormante` |
| Bruit | monolithe en jachère ou brouillé | `resistance-bruit` `lenteur-assumee` `refus-standardisation` |

Chaque émission porte aussi un `#ts:<perception>-<etat>`, composé parmi 64 combinaisons.

`sensitive-llms.txt` rassemble le tout : protocole de lecture, empreinte de chaque monolithe, raccourcis partagés au-dessus de 0,65 de myéline, repentirs des réseaux, trois à cinq capsules. Dans l'œuvre : **Lexicon → EXPORT sensitive-llms.txt**. Ici, il est réécrit à chaque cycle. Les monolithes levés par un visiteur n'y entrent pas.

### Le circuit

```
treeskulltown.com ──lit──▶ GitHub Actions, 2 × par jour ──▶ memory/  analytics/
        ▲                                                        │
        │ pont de lecture                                        ▼
site/network-creatures.html ◀──── iframe ──── index.html (GitHub Pages)
```

- **Sur le site**, une page légère contient l'œuvre et lit pour elle les pages du domaine, en direct.
- **Ici**, l'œuvre seule utilise la dernière lecture faite par GitHub.
- **La mémoire du visiteur** reste dans son navigateur. Quand la mémoire commune a avancé, ses meilleurs raccourcis la rejoignent chez lui.

### Fichiers

| Chemin | Rôle |
|---|---|
| `index.html` | L'œuvre entière. Le noyau, entre `CORE-BEGIN` et `CORE-END`, est aussi celui que GitHub exécute. |
| `site/network-creatures.html` | La page à poser sur treeskulltown.com |
| `site/specimens.json` | Fiches des douze créatures : la seule source à modifier |
| `site/specimens.js` | Moteur des fiches : ancres, titre, valeurs du jour |
| `tools/build-specimens.mjs` | Contrôle les fiches et les écrit dans la page |
| `site/LineOfCode.html` | Redirection de l'ancienne adresse |
| `tools/live.mjs` | Un cycle de vie sans navigateur, sans dépendance |
| `sensitive-llms.txt` | Protocole de lecture, réécrit à chaque cycle |
| `memory/state.json` | Mémoire commune |
| `memory/pages.json` | Extraits des pages, empreinte et densité |
| `analytics/history.csv` | Une ligne par cycle |
| `analytics/latest.json` | Détail du dernier cycle : créatures, raccourcis, pages changées ou mortes |

### Installer

1. **Settings → Pages** : *Deploy from a branch*, `main`, `/ (root)`.
2. **Actions → Creatures live → Run workflow** : premier cycle. Ensuite, deux par jour.
3. Sur le site, publier les deux fichiers de `site/` et renommer l'entrée de menu en **NETWORK CREATURES**, vers `network-creatures.html`.

Une modification de `index.html` ici met à jour le site sans y retoucher.

### Règles tenues

- Une requête à la fois, sur treeskulltown.com seulement.
- 404 ou 410 : le monolithe s'éteint. Panne de réseau : rien n'est conclu.
- État illisible ou non fini : arrêt, rien n'est écrasé.
- Page ajoutée ou retirée : la mémoire est réindexée par nom.
- Durée d'un cycle : variable `LIFE`, 1800 secondes simulées par défaut.

---

© Treeskulltown. *The form before the form.*
