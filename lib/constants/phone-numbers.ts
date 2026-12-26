export interface TerritoryPhone {
  territory: string
  number: string
  tel: string
  /** Page du territoire. Absente pour la métropole. */
  page?: { href: string; lieu: string }
}

export const TERRITORY_PHONES: TerritoryPhone[] = [
  { territory: 'Guyane', number: '05 94 96 35 00', tel: '+594594963500', page: { href: '/standard-telephonique/guyane', lieu: 'en Guyane' } },
  { territory: 'Guadeloupe', number: '05 90 17 35 00', tel: '+590590173500', page: { href: '/standard-telephonique/guadeloupe', lieu: 'en Guadeloupe' } },
  { territory: 'Martinique', number: '05 96 31 35 00', tel: '+596596313500', page: { href: '/standard-telephonique/martinique', lieu: 'en Martinique' } },
  { territory: 'La Reunion', number: '02 63 08 55 00', tel: '+262263085500', page: { href: '/standard-telephonique/la-reunion', lieu: 'à La Réunion' } },
  { territory: 'France', number: '01 89 56 05 00', tel: '+33189560500' },
]
