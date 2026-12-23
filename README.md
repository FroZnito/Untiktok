# Untiktok — by FroZn

Userscript (Tampermonkey / Violentmonkey) qui **fait le ménage dans ton compte TikTok** depuis le site : reposts,
favoris, j'aime, sons enregistrés, commentaires, publications, brouillons, abonnements, followers et messages privés,
soit **tout seul**, soit **un par un** avec la vidéo ou le son qui se joue dans la fenêtre pendant que tu choisis.

Untiktok est le petit frère d'[Undiscord Remake](https://github.com/FroZnito/Undiscord-remake),
d'[Uninstagram](https://github.com/FroZnito/Uninstagram) et d'[Unsnapchat](https://github.com/FroZnito/Unsnapchat) :
même interface, même moteur prudent, mêmes garde-fous.

> ⚠️ Les conditions d'utilisation de TikTok interdisent les outils automatiques. Untiktok fait ce que tu pourrais faire
> à la main, à un rythme proche, mais tu l'utilises sous ta responsabilité.

📖 **[Guide complet d'utilisation](docs/GUIDE.md)** : chaque écran pas à pas, réglages, sécurité et dépannage.

## Installation

1. Installe [Tampermonkey](https://www.tampermonkey.net/) ou [Violentmonkey](https://violentmonkey.github.io/).
   Sur **Chrome** et **Edge**, active aussi **« Autoriser les scripts utilisateur »** dans les détails de l'extension
   (ou le mode développeur), sinon aucun userscript ne s'exécute.
2. **[Clique ici pour installer Untiktok](https://raw.githubusercontent.com/FroZnito/Untiktok/main/dist/untiktok.user.js)**
   puis valide dans Tampermonkey. Les mises à jour arrivent ensuite automatiquement.
3. Va sur <https://www.tiktok.com> en étant connecté : un bouton noir apparaît à droite (il se déplace à la souris).
   Le raccourci **Alt + Shift + U** ouvre et ferme aussi la fenêtre.
4. Première fois ? Suis le [premier nettoyage pas à pas](docs/GUIDE.md#3-premier-nettoyage-pas-à-pas).

Pour construire le script toi-même : `npm install` puis `npm run build`, et ouvre `dist/untiktok.user.js`.

## Ce qu'il nettoie

| Liste | Ce qui se passe |
| --- | --- |
| **Reposts**, **Favoris**, **J'aime** | La vidéo est retirée de ta liste. |
| **Sons enregistrés** | Le son est retiré de tes favoris. Le site de TikTok n'a pas de bouton pour ça : Untiktok le demande, puis relit ta liste pour vérifier que le son est vraiment parti. |
| **Commentaires** | Tes commentaires et tes réponses sont supprimés pour tout le monde. |
| **Publications** | Tes propres vidéos et photos sont supprimées pour tout le monde. |
| **Brouillons** | Ceux de TikTok Studio, sur le site. |
| **Abonnements** | Tu ne suis plus le compte. |
| **Followers** | Le compte ne te suit plus. Le site n'a pas de bouton pour ça non plus : Untiktok le demande et vérifie. Si TikTok refuse, une option peut bloquer puis débloquer le compte. |
| **Messages privés** | La conversation ouverte seulement : voir ci-dessous. |

### Et les messages privés ?

Le bouton « Supprimer » de TikTok n'efface un message que **de ton côté**. TikTok a aussi une fonction pour le retirer
**des deux côtés**, mais aucun bouton du site ne l'utilise. Untiktok peut la demander pour **tes** messages (**Pour tout
le monde**), sans garantie : TikTok peut refuser, surtout pour les anciens. Untiktok te dit alors ce qui s'est vraiment
passé, et par défaut il laisse le message en place.

### Ce qui n'est pas possible

- Les **brouillons du téléphone** : ils ne sont pas chez TikTok, seulement dans l'application.
- L'**historique** des vidéos vues : le site ne le donne pas (l'application permet de le vider).
- Les **dossiers de favoris** : les vidéos sont retirées, mais les dossiers vides restent.
- Trier par **date de repost, de j'aime ou d'enregistrement** : TikTok ne donne que la date de publication.

## Deux façons de faire

- **Manuel, un par un** : chaque élément s'affiche pendant que la lecture des listes continue derrière. Les **vidéos se
  jouent** dans la fenêtre, les photos défilent avec leur musique, les **sons ont un lecteur avec un curseur**, et un
  commentaire montre la vidéo sous laquelle il se trouve. Tu choisis **Garder** (K) ou **Retirer** (D).
- **Automatique** : Untiktok lit chaque liste choisie et retire tout ce qui correspond, avec des pauses régulières.

## Fonctionnalités

**Avant de toucher à quoi que ce soit**
- **Aperçu** : tout ce qui serait retiré, sans rien changer. Les vidéos se jouent au survol, un clic les ouvre en grand.
  Tu décoches ce que tu veux garder, puis tu retires la sélection ou tu l'examines un par un.
- **Filtres** : mots contenus, comptes à **ne jamais toucher** ou à cibler, vidéos ou photos, dates, « garder les N plus
  récents », abonnements non réciproques, comptes vérifiés. Quand un filtre de type, de dates ou « seulement ces comptes »
  ne veut rien dire pour une des listes cochées, elle est laissée de côté. S'il ne sert à aucune, la fenêtre et la
  confirmation du mode automatique préviennent qu'il est sans effet.
- Confirmation avant un nettoyage automatique, avec « RETIRER » à taper.
- **Archive** locale des liens et des textes de ce qui a été retiré, exportable en HTML, JSON ou CSV. Ce que TikTok n'a
  pas confirmé clairement y est marqué « Peut-être retiré ».

**Sécurité**
- Untiktok passe par le **client du site de TikTok**, avec les mêmes demandes que ses boutons quand ils existent. Rien
  n'est compté comme retiré sans la confirmation de TikTok. Pour les sons et les followers, il relit aussi tes listes, et
  corrige ses comptes si l'un d'eux est toujours là.
- **Rythme prudent** réglable, **vitesse adaptative**, nouveaux essais espacés, **pauses** régulières, mise en pause
  après plusieurs échecs de suite, arrêt si la session expire ou si le compte change.
- Quand TikTok **refuse** un élément, tu peux choisir à nouveau : réessayer, garder ou, pour un message, le supprimer
  seulement de ton côté.
- Si TikTok demande une **vérification** (puzzle), la fenêtre lui laisse la place, attend que tu la résolves, puis
  reprend.

**Interface** : fenêtre déplaçable et redimensionnable, thème clair/sombre qui suit TikTok, français / anglais
(automatique), suivi en direct, journal filtrable, mode discret (floute noms, textes et images), notification et son
de fin.

**Vie privée** : aucun serveur, aucun traqueur. Le script utilise la session déjà ouverte dans l'onglet, ne lit jamais
ton mot de passe et ne parle qu'à TikTok. L'archive et les réglages restent dans ce navigateur.

## Développement

```bash
npm run dev        # build en continu + faux TikTok local sur http://localhost:8790
npm run test       # tests (listes, retraits, messages, moteur, filtres, lecteurs, archive, textes)
npm run typecheck
npm run check      # typecheck + tests + build
```

`npm run dev` sert un **playground** (`dev/playground.html`) qui imite TikTok en mémoire
([dev/fakeTiktok.ts](dev/fakeTiktok.ts)) : le bundle webpack tel que le script le voit, le client du site, chaque liste
avec sa façon de compter les pages, la messagerie, des vidéos et des sons fabriqués sur place, et une fausse
vérification.

Paramètres du playground : `?size=70` (éléments par liste), `?latency=120` (ms par demande), `?fail=9` (un retrait sur 9
échoue, `0` pour jamais), `?status=2150` (comment il échoue), `?session=N` (déconnecté après N retraits),
`?loggedOut=1`, `?sounds=none` (les sons ne partent pas), `?followers=refuse` (ou `ignored` : TikTok dit
oui sans rien faire), `?recall=60` (messages retirables pour tous pendant N minutes), `?lag=2` (les listes tardent à se
mettre à jour), `?expired=1` (adresses des vidéos expirées), `?pinned=2` (publications épinglées).

La version `[DEV]` du script s'installe depuis `http://localhost:8790/dist/untiktok.dev.user.js`, à côté du script publié,
qu'elle ne modifie pas. Désactive le script publié pendant tes essais : un seul des deux démarre dans la page. Sur
tiktok.com, ils partagent les réglages et l'archive. Rouvre cette adresse après une modification pour la réinstaller.

### Publier une version

1. Ajoute une section `## [x.y.z]` dans [CHANGELOG.md](CHANGELOG.md).
2. `npm run release -- patch` (ou `minor`, `major`, `1.2.3`) : vérifie, compile, commite et crée le tag.
3. `git push --follow-tags` : GitHub Actions crée la release, et Tampermonkey propose la mise à jour à tout le monde.

```
src/
  core/        logique pure, testée : moteur, filtres, archive
  platform/    contact avec TikTok : son client, ses listes, sa messagerie, la page, le stockage
  ui/          interface Preact (signals) : état, contrôleur, lecteurs, pages, composants, styles
  i18n/        traductions fr / en
dev/           faux TikTok (tests + playground)
tests/         Vitest
scripts/       build esbuild → dist/untiktok.user.js
```

## Auteur

**Untiktok** est développé par **FroZn** ([@FroZnito](https://github.com/FroZnito)).
Bugs et idées : [ouvre une issue](https://github.com/FroZnito/Untiktok/issues).

Untiktok n'est affilié ni à TikTok ni à ByteDance.

## Licence

MIT © 2026 FroZn.
