# Guide d'utilisation — Untiktok by FroZn

Ce guide explique chaque écran d'Untiktok, pas à pas. Pour l'installation rapide, voir le [README](../README.md).

> ⚠️ Les **commentaires, publications, brouillons et messages** supprimés ne reviennent pas. En cas de doute, commence
> par l'**Aperçu** ou le **mode manuel**.

## Sommaire

1. [Installation](#1-installation)
2. [Ouvrir l'outil](#2-ouvrir-loutil)
3. [Premier nettoyage pas à pas](#3-premier-nettoyage-pas-à-pas)
4. [Ce que fait chaque liste](#4-ce-que-fait-chaque-liste)
5. [Onglet Nettoyer](#5-onglet-nettoyer)
6. [Le mode manuel](#6-le-mode-manuel)
7. [Le mode automatique](#7-le-mode-automatique)
8. [Les messages privés](#8-les-messages-privés)
9. [Archive et Journal](#9-archive-et-journal)
10. [Réglages](#10-réglages)
11. [Sécurité et vie privée](#11-sécurité-et-vie-privée)
12. [Dépannage](#12-dépannage)

## 1. Installation

1. Installe [Tampermonkey](https://www.tampermonkey.net/) ou [Violentmonkey](https://violentmonkey.github.io/).
2. Sur Chrome et Edge, ouvre les détails de l'extension et active **« Autoriser les scripts utilisateur »** (ou le mode
   développeur sur les anciennes versions). Sans ça, aucun userscript ne s'exécute.
3. Ouvre le [lien d'installation](https://raw.githubusercontent.com/FroZnito/Untiktok/main/dist/untiktok.user.js) et
   clique sur **Installer**. Les mises à jour arrivent ensuite toutes seules.

## 2. Ouvrir l'outil

Va sur <https://www.tiktok.com> et connecte-toi. Un **bouton noir** apparaît à droite de la page ; le raccourci
**Alt + Shift + U** ouvre et ferme aussi la fenêtre. S'il te gêne, **fais glisser le bouton** ailleurs : il y reste. La
fenêtre se déplace par son en-tête et se redimensionne par son coin.

En bas à gauche de la fenêtre, ton compte apparaît avec un point vert quand Untiktok l'a trouvé.

## 3. Premier nettoyage pas à pas

1. Dans **Que veux-tu nettoyer ?**, coche une liste, par exemple **Reposts**. Le nombre d'éléments est affiché dessous.
2. Dans **Comment ?**, garde **Manuel, un par un** pour décider toi-même.
3. Clique sur **Aperçu** : Untiktok montre tout ce qui serait retiré, sans rien changer. Passe la souris sur une vidéo
   pour la voir bouger, clique dessus pour la voir en grand avec le son.
4. Décoche ce que tu veux garder, puis clique sur **Examiner un par un** pour décider devant chaque vidéo, ou sur
   **Tout retirer** pour retirer d'un coup ce qui est coché.

Pour un premier essai, fais-le sur un seul élément et vérifie dans TikTok.

## 4. Ce que fait chaque liste

- **Reposts, Favoris, J'aime** : la vidéo quitte ta liste. Elle reste sur TikTok.
- **Sons enregistrés** : le site de TikTok n'a pas de bouton pour les retirer. Untiktok le demande quand même, puis
  relit ta liste : un par un pour les premiers, ensuite par dizaine et à la fin du nettoyage. Si un son est toujours là,
  il passe dans les échecs, même s'il venait d'être compté comme retiré, et le Journal le dit.
- **Commentaires** : tes commentaires et tes réponses, supprimés pour tout le monde. Les réponses reçues par un
  commentaire partent avec lui.
- **Publications** : tes propres vidéos et photos, supprimées pour tout le monde.
- **Brouillons** : ceux de **TikTok Studio** sur le site. Ceux du téléphone ne sont que dans le téléphone.
- **Abonnements** : tu ne suis plus le compte.
- **Followers** : le compte ne te suit plus ; il peut te suivre à nouveau. Là non plus, le site n'a pas de bouton :
  Untiktok vérifie de la même façon. L'option **« Si TikTok refuse, bloquer puis débloquer »** arrive au même résultat,
  mais **tu ne suivras plus ce compte non plus** : bloquer coupe l'abonnement dans les deux sens. Elle est désactivée au
  départ.
- **Messages privés** : voir la [partie 8](#8-les-messages-privés).

## 5. Onglet Nettoyer

### Que veux-tu nettoyer ?

Coche une ou plusieurs listes. Un « + » après le nombre veut dire qu'il y en a davantage : TikTok ne donne pas toujours
le total. ↻ recompte.

### Filtres

Tu ne vois que les filtres utiles aux listes cochées. Trois d'entre eux ne veulent rien dire pour certaines listes : le
type de publication, les dates (pour les sons, les abonnements et les followers) et « seulement ces comptes » (pour tes
publications, tes brouillons et les messages). Cochées avec d'autres, Untiktok **laisse alors ces listes de côté** plutôt
que de les vider entièrement, et te le signale sous les filtres.

Si le filtre ne sert à **aucune** des listes cochées, il n'est plus affiché et **ne compte plus** : les listes sont
nettoyées en entier. C'est le cas d'une date réglée pour les reposts quand tu ne coches plus que les sons. Untiktok te le
dit sous les filtres (**Filtre sans effet ici**) et dans la confirmation du mode automatique.

Si Untiktok ne comprend pas ce que tu as écrit (un nom de compte, une date qui n'existe pas, une année à deux chiffres,
un nombre négatif), il le dit sous le champ et **refuse de démarrer**, pour ne rien retirer que tu voulais garder.

- **Type de publication** : vidéos, photos, ou les deux.
- **Contient** : un mot de la description, du commentaire, du titre ou du nom de l'auteur. Plusieurs mots séparés par des
  virgules : un seul suffit. Majuscules et accents sont ignorés.
- **Ne jamais toucher à** : ces comptes et leurs vidéos sont laissés tranquilles, ainsi que ta conversation avec eux et
  ce qu'ils écrivent dans un groupe. Écris `@nom`, `nom` ou l'adresse du profil, celle qui contient le `@nom` : les
  liens courts (`vm.tiktok.com/…`) ne disent pas de quel compte il s'agit. Sépare les comptes par une virgule ou un
  espace. Untiktok affiche dessous ce qu'il a compris. Quand l'auteur d'un élément est inconnu, l'élément est gardé.
- **Seulement ces comptes** : l'inverse.
- **À partir du / Jusqu'au** : jours entiers. Pour les vidéos, c'est la date de **publication** : TikTok ne dit pas quand
  tu as reposté, aimé ou enregistré.
- **Garder les plus récents** : laisse ce nombre d'éléments en haut de chaque liste, ainsi que tes publications épinglées.
- **Seulement si ce n'est pas réciproque** et **Laisser les comptes vérifiés** : pour les abonnements et les followers.

### Aperçu

Tout ce qui serait retiré, coché d'avance. Les vidéos sont en grille, les sons ont leur lecteur. Clique sur une vidéo
pour l'ouvrir en grand, puis passe de l'une à l'autre avec ← et →. **Tout** et **Aucun** agissent sur les listes
affichées.

L'aperçu reste disponible après coup : **Voir ce qui a été trouvé** y revient, sans ce qui a été retiré entre-temps, et
avec ce que tu as choisi de garder décoché. Si tu as changé les filtres depuis, ce qu'ils laissent maintenant de côté est
décoché aussi, et l'aperçu te le signale. Pour voir ce qu'un filtre plus large ajoute, relance un aperçu.

Si TikTok cesse de répondre au milieu d'une liste, l'écran le dit : ce qui est affiché n'est alors pas complet.

### Confirmation

Avant un nettoyage automatique ou une grosse sélection, Untiktok résume ce qui va se passer, y compris pour les messages
(des deux côtés ou seulement du tien), et demande de taper **RETIRER**. La case de l'archive est cochée par défaut.

## 6. Le mode manuel

Les éléments s'affichent **un par un** pendant que la lecture des listes continue derrière.

- Les **vidéos** se jouent toutes seules, avec leurs commandes au survol.
- Les **photos** défilent avec les flèches, et leur musique a son lecteur.
- Les **sons** ont un lecteur avec un **curseur** pour aller où tu veux.
- Un **commentaire** montre la vidéo sous laquelle il se trouve.

| Touche | Action |
| --- | --- |
| **K** | Garder (rien n'est fait) |
| **D** ou Suppr | Retirer |
| **E** | Supprimer pour tout le monde (tes messages privés seulement) |
| **←** / **→** | Élément précédent / suivant |

Les touches marchent tant que ton dernier clic était dans la fenêtre d'Untiktok, jamais pendant que tu écris. Les
actions partent l'une après l'autre, au rythme réglé : tu peux continuer sans attendre.

Une vidéo **supprimée ou privée** ne peut plus être lue, mais elle peut quand même être retirée de ta liste.

Si TikTok **refuse**, l'élément le dit et tu peux choisir à nouveau : réessayer, garder ou, pour un message, le supprimer
seulement de ton côté. Une fois le nettoyage fini, **Revoir les échecs** repasse sur ceux qui restent.

**Garder tout le reste** garde ce qui n'est pas encore examiné et arrête la lecture. **Retirer tout le reste** retire
tout ce qui n'est pas encore examiné, y compris ce que la lecture trouvera encore, après confirmation. Si tu arrêtes le
nettoyage, ce qui était encore en file n'est pas fait, et l'élément le dit.

## 7. Le mode automatique

Untiktok lit chaque liste choisie et retire au fur et à mesure tout ce qui correspond. L'écran de suivi montre où il en
est et les dernières actions. **Pause** et **Arrêter** restent disponibles à tout moment, et la fenêtre peut rester
fermée. Garde simplement l'onglet TikTok ouvert.

Un commentaire, un message, une publication ou un brouillon que tu ajoutes pendant ce temps n'est **pas touché**. Pour les
autres listes, TikTok ne dit pas quand tu as ajouté un élément : une vidéo que tu aimes ou un compte que tu suis pendant
le nettoyage peut partir avec le reste, si sa liste est cochée.

**Combien de temps ?** En vitesse Équilibrée, compte environ 40 minutes pour 1 000 éléments, pauses comprises. Pour des
milliers de favoris, il faut plusieurs heures : tu peux arrêter et reprendre un autre jour.

Quand TikTok répond mal, Untiktok attend 5 s, puis 15 s avant de réessayer, et ralentit le rythme. Après 6 échecs de
suite, il se met en pause : regarde le Journal, puis reprends ou arrête. Si la session expire, ou si tu
changes de compte dans un autre onglet, tout s'arrête.

**Si TikTok demande une vérification** (un puzzle à faire glisser), la fenêtre s'efface pour te laisser la résoudre, puis
tout reprend. Untiktok ne la résout jamais à ta place.

## 8. Les messages privés

Ouvre une conversation dans les **Messages** de TikTok : Untiktok ne travaille que sur celle-là, et son nom s'affiche
dans la fenêtre.

- **Mes messages** (par défaut) ou **Toute la conversation**. Les messages des autres ne peuvent être supprimés que de
  ton côté.
- **Essayer de supprimer pour tout le monde** : TikTok a cette fonction en interne mais ne la propose pas sur son site.
  Untiktok la demande pour tes messages. TikTok peut refuser, surtout pour les anciens.
- **Si TikTok refuse, supprimer au moins pour moi** : désactivé au départ. Une fois le message supprimé de ton côté, tu
  ne pourras plus réessayer pour l'autre personne. Le Journal dit combien de messages sont dans ce cas.

Chaque message dit ce qui s'est vraiment passé : **Supprimé pour tout le monde**, **Supprimé pour moi**, ou le refus de
TikTok. Commence par un seul message, et demande à l'autre personne s'il a disparu chez elle.

## 9. Archive et Journal

**Archive** : le lien et le texte de chaque élément retiré, gardés dans ce navigateur seulement. La copie est faite juste
avant l'action, et enlevée si l'action n'a pas eu lieu. Quand TikTok n'a pas répondu clairement, elle reste avec la
mention **Peut-être retiré** : vérifie dans ta liste. Pratique pour retrouver une vidéo retirée par erreur. Les vidéos
et les sons ne sont pas copiés. Chaque compte TikTok ne voit que sa propre archive. Elle garde 100 000 éléments au plus ;
exporte-la en **HTML** (lisible), **JSON** ou **CSV** (Excel). L'export contient **ce qui est affiché** : enlève la
recherche et la catégorie pour tout avoir, surtout avant de **Vider**, qui efface toute l'archive. Plusieurs onglets TikTok
peuvent y écrire en même temps.

**Journal** : ce qui s'est passé, filtrable, avec copie et export. Il garde les 600 dernières lignes et **s'efface quand
tu recharges ou fermes la page** : copie-le avant si tu en as besoin. Il ne contient ni tes messages ni tes commentaires,
mais il contient ton nom TikTok, le nom des conversations lues ou nettoyées et celui d'un compte resté bloqué, ou qui a pu
le rester. Retire-les avant de le partager sur GitHub, où tout est public.

## 10. Réglages

- **Vitesse** : Prudent (3 s entre deux actions), Équilibré (1,5 s, par défaut), Rapide (0,8 s), ou Perso. TikTok ne
  publie aucune limite. Le temps entre deux actions varie toujours de ±25 %.
- **Ralentir tout seul en cas d'erreur**, **Essais par élément** (3 par défaut).
- **Pauses** : 2 minutes toutes les 200 actions par défaut (0 = jamais).
- **Sécurité** : demander confirmation, mode discret (floute noms, textes et images), archiver avant de retirer.
- **Lecture** : lecture automatique, sans le son, volume.
- **À la fin** : petit son, et notification du navigateur quand l'onglet n'est pas affiché (désactivée au départ).
- **Général** : langue, thème, bouton flottant.

Les réglages de vitesse et de pauses s'appliquent au nettoyage suivant, pas à celui en cours.

## 11. Sécurité et vie privée

- Tout se passe dans ton navigateur : aucun serveur, aucun traqueur, aucun mot de passe.
- Untiktok passe par le client du site de TikTok, avec les mêmes demandes que ses boutons quand ils existent. Pour les
  sons, les followers et les messages « pour tout le monde », le site n'a pas de bouton.
- Rien n'est compté comme retiré sans la confirmation de TikTok.
- Lire une conversation ne la marque pas comme lue.

## 12. Dépannage

**Le bouton noir n'apparaît pas.** Active « Autoriser les scripts utilisateur » dans les détails de l'extension, puis
recharge la page. Vérifie aussi dans les Réglages que le bouton flottant est activé (Alt + Shift + U ouvre la fenêtre).

**« Recherche du compte… » ne finit jamais, ou « TikTok introuvable ».** Recharge la page. Si ça continue, TikTok a sans
doute changé son site : regarde s'il existe une mise à jour, ou signale-le sur GitHub avec le Journal.

**Une vidéo ne se lance pas.** Clique sur **Réessayer**. Si elle est marquée « supprimée ou privée », plus personne ne
peut la lire.

**Beaucoup d'échecs, ou des vérifications à répétition.** Passe en vitesse Prudente, ou reprends dans quelques heures.

**« TikTok a dit oui, mais l'élément est toujours là ».** Soit TikTok a accepté la demande sans l'appliquer, soit sa liste
est en retard. L'élément n'est pas compté comme retiré : recompte un peu plus tard. S'il est toujours là, passe par
l'application, et signale-le sur GitHub.

**« … comptés comme retirés sont toujours là ».** Même chose, découverte en relisant la liste après coup. Ces éléments
sont passés dans les échecs, et revenus dans l'aperçu si le nettoyage en venait : **Revoir les échecs** les reprend.

**« Un autre compte est connecté ».** Tu as changé de compte dans un autre onglet, et cette page montre encore l'ancien.
Recharge-la.

**« @compte ne te suit plus, mais est resté bloqué ».** Untiktok n'a pas réussi à le débloquer après trois essais : ouvre
son profil sur TikTok et débloque-le. Dans l'archive, il porte la mention **Resté bloqué**.

**« @compte est peut-être bloqué, ou le sera un peu plus tard ».** TikTok n'a pas répondu clairement au blocage ou au
déblocage, et peut encore appliquer le blocage après coup : regarde son profil maintenant, puis de nouveau un peu plus
tard, et débloque-le s'il le faut. Si tu le reprends avec **Revoir les échecs**, Untiktok commence par le débloquer.

**« Des listes n'ont pas pu être lues en entier ».** TikTok a cessé de répondre en cours de route. Rien n'est perdu :
relance pour ces listes un peu plus tard.

**Une liste n'est pas vide après un nettoyage.** Relance-la. TikTok met parfois du temps à mettre ses listes à jour.

**Le compteur du profil ne change pas.** TikTok le met à jour avec du retard. Recharge la page un peu plus tard.
