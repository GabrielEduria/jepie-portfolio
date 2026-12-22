// Edit this file to update the site's content.
// Any field left empty ('' or null) shows a dashed placeholder chip on the site,
// so you can see at a glance what still needs filling in.

export const profile = {
  name: 'Jepie',
  role: 'Roblox developer',
  years: 10,
  intro:
    'I build Roblox games from the first gray-box map to live updates: gameplay scripting, game systems, UI and the fixes after players show up.',
  available: true, // shows the green "open for work" badge
}

import coinObby from './assets/coin-obby.svg'
import eggHatch from './assets/egg-hatch.svg'

// image: an illustration is used for now; swap in a real screenshot from ./assets or a URL.
// link: the game's roblox.com/games/... URL.
// genre / built: short labels shown as tags on the card.
export const games = [
  {
    name: 'Coin Obby',
    genre: 'Obby',
    about:
      'A lava-floor obstacle course where players collect coins across colored stages, then spend them on speed, jump and trail upgrades.',
    built: ['Checkpoint & stage saving', 'Coin pickups + DataStore', 'Upgrade shop UI', 'Moving/kill parts'],
    visits: '',
    role: 'Solo developer',
    link: '',
    image: coinObby,
  },
  {
    name: 'Hatch an Egg',
    genre: 'Simulator',
    about:
      'A pet simulator where players earn currency, open eggs with weighted rarities and build up a pet inventory with equip and multipliers.',
    built: ['Weighted rarity rolls', 'Hatch animation (TweenService)', 'Pet inventory & equip', 'Triple hatch game pass'],
    visits: '',
    role: 'Solo developer',
    link: '',
    image: eggHatch,
  },
]

export const skills = [
  { title: 'Scripting', icon: '{ }', tags: ['Luau', 'ModuleScripts', 'Client/server architecture', 'RemoteEvents'] },
  { title: 'Game systems', icon: '⚙', tags: ['DataStores', 'Inventory & shops', 'Game passes', 'Anti-exploit checks'] },
  { title: 'Studio craft', icon: '✦', tags: ['UI', 'TweenService', 'Building & lighting', 'Mobile performance'] },
]

export const timeline = [
  { years: '2023 – now', title: 'Current role or main project', text: '' },
  { years: '2020 – 2023', title: 'Studio, commissions or team work', text: '' },
  { years: '2016 – 2020', title: 'First games and first scripts', text: '' },
]

// href is optional; for Email use 'mailto:you@example.com'.
// copy: true adds a "Copy" button (handy for Discord usernames).
export const contacts = [
  { label: 'Discord', value: '', href: '', copy: true },
  { label: 'Email', value: '', href: '', copy: true },
  { label: 'Roblox profile', value: '', href: '', copy: false },
]
