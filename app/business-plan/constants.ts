export const MOROCCO_CITIES = [
  'Agadir',
  'Casablanca',
  'Rabat',
  'Fès',
  'Marrakech',
  'Tanger',
  'Meknès',
  'Oujda',
  'Kénitra',
  'Tétouan',
  'Safi',
  'Mohammedia',
  'Khouribga',
  'Béni Mellal',
  'El Jadida',
  'Taza',
  'Nador',
  'Settat',
  'Ksar El Kébir',
  'Larache',
  'Khémisset',
  'Guelmim',
  'Berrechid',
  'Taourirt',
  'Taroudant',
  'Guercif',
  'Ouarzazate',
  'Dakhla',
  'Essaouira',
  'Al Hoceïma',
];

export function isValidMoroccanPhone(phone: string): boolean {
  if (!phone) return false;
  const cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
  return (
    (cleaned.length === 10 && (cleaned.startsWith('06') || cleaned.startsWith('07'))) ||
    (cleaned.length === 9 && (cleaned.startsWith('6') || cleaned.startsWith('7'))) ||
    (cleaned.length === 12 && (cleaned.startsWith('2126') || cleaned.startsWith('2127')))
  );
}

