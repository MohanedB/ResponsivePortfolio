import clockSquare from '../Image/case-studies/night-watch/clock-square.jpg';
import wallBuy from '../Image/case-studies/night-watch/wall-buy.jpg';
import infected from '../Image/case-studies/night-watch/infected.jpg';
import blackwater from '../Image/case-studies/night-watch/blackwater.jpg';
import eastDepot from '../Image/case-studies/night-watch/east-depot.jpg';
import lunette from '../Image/case-studies/night-watch/lunette.jpg';

const captions = (film) => [
  { lang: 'en', label: 'English', src: `/media/night-watch/${film}.en.vtt` },
  { lang: 'fr', label: 'Français', src: `/media/night-watch/${film}.fr.vtt` },
];

export const nightWatchCaseStudy = {
  role: {
    en: 'Game Programmer · Game design, playtesting and tuning',
    fr: 'Programmeur de jeux vidéo · Conception, tests et équilibrage',
  },
  intro: {
    en: 'Montréal, 1941. You start with a pistol and thirty rounds. When you earn your first 400 points, do you buy a second weapon or open the shutters to Le Phare?',
    fr: 'Montréal, 1941. Vous commencez avec un pistolet et trente balles. Avec vos 400 premiers points, allez-vous acheter une deuxième arme ou ouvrir les grilles du Phare ?',
  },
  githubLabel: {
    en: 'GitHub · Gallery and credits',
    fr: 'GitHub · Galerie et crédits',
  },
  availability: {
    en: 'Third-party art and audio belong to their creators. The source and Windows build are private.',
    fr: 'Les ressources visuelles et sonores de tiers appartiennent à leurs créateurs. Le code source et la version Windows restent privés.',
  },
  media: [
    {
      kind: 'video',
      src: '/media/night-watch/night-watch-gameplay.mp4',
      captions: captions('gameplay'),
      poster: clockSquare,
      alt: {
        en: 'Night Watch gameplay in Zombies and Extraction',
        fr: 'Night Watch en jeu dans les modes Zombies et Extraction',
      },
      caption: {
        en: 'Zombies and Extraction · 1:47. Follow the first five waves in The Gilded Hour. The raid at Blackwater Quay starts at 1:03.',
        fr: 'Zombies et Extraction · 1 min 47 s. Suivez les cinq premières vagues dans The Gilded Hour. Le raid à Blackwater Quay commence à 1 min 03 s.',
      },
    },
    {
      kind: 'video',
      src: '/media/night-watch/night-watch-arsenal.mp4',
      captions: captions('arsenal'),
      poster: lunette,
      alt: {
        en: 'Aiming and firing all 15 weapons in Night Watch',
        fr: 'Visée et tir avec les 15 armes de Night Watch',
      },
      caption: {
        en: 'The arsenal · 0:30. The same stretch of street makes it easy to compare each sight, firing rhythm and sound.',
        fr: 'L’arsenal · 30 s. La même rue sert de repère pour comparer les viseurs, la cadence et le son de chaque arme.',
      },
    },
    {
      kind: 'image',
      src: wallBuy,
      alt: {
        en: 'A glowing wall outline of the Swift with a price of 600 points',
        fr: 'Silhouette lumineuse du Swift sur un mur, au prix de 600 points',
      },
      caption: {
        en: 'A marked wall in the Passage sells the Swift. Returning to the same spot lets you refill it.',
        fr: 'Un mur du Passage permet d’acheter le Swift. On peut y revenir pour refaire le plein de munitions.',
      },
    },
    {
      kind: 'image',
      src: infected,
      alt: {
        en: 'An infected usher in a red cap and a second attacker closing in outside Le Phare',
        fr: 'Un ouvreur infecté en uniforme rouge et un deuxième assaillant devant Le Phare',
      },
      caption: {
        en: 'The usher’s uniform ties the infected to the nearby Palais Luciole.',
        fr: 'L’uniforme de l’ouvreur rappelle le Palais Luciole, à quelques pas de là.',
      },
    },
    {
      kind: 'image',
      src: blackwater,
      alt: {
        en: 'A burning car and a field station on the wet main street of Blackwater Quay',
        fr: 'Voiture en flammes et poste de terrain dans la rue principale de Blackwater Quay sous la pluie',
      },
      caption: {
        en: 'Blackwater Quay. A raid gives players 165 seconds to search the district before evacuation.',
        fr: 'Blackwater Quay. Les joueurs ont 165 secondes pour fouiller le quartier avant l’évacuation.',
      },
    },
    {
      kind: 'image',
      src: eastDepot,
      alt: {
        en: 'The green East Depot exit sign lights up as the evacuation clock starts',
        fr: 'Le panneau vert d’East Depot s’allume au début du compte à rebours',
      },
      caption: {
        en: 'At East Depot, five uninterrupted seconds inside the exit secure the haul.',
        fr: 'À East Depot, il faut rester cinq secondes de suite dans la zone d’extraction pour conserver le butin.',
      },
    },
  ],
};
