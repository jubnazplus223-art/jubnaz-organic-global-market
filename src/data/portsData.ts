export interface CountryPort {
  country: string;
  flag: string;
  ports: string[];
}

export const DESTINATION_COUNTRIES_DATA: CountryPort[] = [
  {
    country: 'India',
    flag: '🇮🇳',
    ports: [
      'Tuticorin Port (V.O. Chidambaranar)',
      'JNPT / Nhava Sheva Port (Mumbai)',
      'Mangalore Port (New Mangalore)',
      'Cochin Port (Kochi)',
      'Visakhapatnam Port (Vizag)',
      'Mundra Port (Gujarat)',
      'Chennai Port',
      'Kandla Port (Deendayal Port)',
      'Krishnapatnam Port'
    ]
  },
  {
    country: 'Vietnam',
    flag: '🇻🇳',
    ports: [
      'Ho Chi Minh City Port (Cat Lai)',
      'Haiphong Port',
      'Cai Mep International Terminal',
      'Da Nang Port',
      'Quy Nhon Port'
    ]
  },
  {
    country: 'China',
    flag: '🇨🇳',
    ports: [
      'Qingdao Port',
      'Ningbo-Zhoushan Port',
      'Tianjin Port',
      'Shanghai Port',
      'Dalian Port',
      'Guangzhou Port (Nansha)',
      'Xiamen Port',
      'Shenzhen Port (Yantian / Shekou)'
    ]
  },
  {
    country: 'Netherlands (EU Hub)',
    flag: '🇳🇱',
    ports: [
      'Port of Rotterdam',
      'Port of Amsterdam',
      'Vlissingen Port (Zeeland)'
    ]
  },
  {
    country: 'United Arab Emirates',
    flag: '🇦🇪',
    ports: [
      'Jebel Ali Port (Dubai)',
      'Khalifa Port (Abu Dhabi)',
      'Port of Sharjah (Khalid Port)',
      'Port of Fujairah'
    ]
  },
  {
    country: 'Turkey',
    flag: '🇹🇷',
    ports: [
      'Mersin Port',
      'Ambarli Port (Istanbul)',
      'Izmir Port (Alsancak)',
      'Gemlik Port',
      'Aliaga Port'
    ]
  },
  {
    country: 'United States',
    flag: '🇺🇸',
    ports: [
      'Port of New York & New Jersey',
      'Port of Los Angeles',
      'Port of Long Beach',
      'Port of Houston',
      'Port of Savannah',
      'Port of Norfolk (Virginia)',
      'Port of Baltimore'
    ]
  },
  {
    country: 'United Kingdom',
    flag: '🇬🇧',
    ports: [
      'Port of Felixstowe',
      'Port of Southampton',
      'London Gateway Port',
      'Port of Liverpool',
      'Immingham Port'
    ]
  },
  {
    country: 'Germany',
    flag: '🇩🇪',
    ports: [
      'Port of Hamburg',
      'Port of Bremerhaven'
    ]
  },
  {
    country: 'Singapore',
    flag: '🇸🇬',
    ports: [
      'Port of Singapore (Pasir Panjang Terminal)',
      'Port of Singapore (Jurong Port)'
    ]
  },
  {
    country: 'Malaysia',
    flag: '🇲🇾',
    ports: [
      'Port Klang (Westports)',
      'Port Klang (Northport)',
      'Penang Port',
      'Johor Port (Pasir Gudang)',
      'Port of Tanjung Pelepas'
    ]
  },
  {
    country: 'Indonesia',
    flag: '🇮🇩',
    ports: [
      'Tanjung Priok Port (Jakarta)',
      'Tanjung Perak Port (Surabaya)',
      'Belawan Port (Medan)'
    ]
  },
  {
    country: 'Egypt',
    flag: '🇪🇬',
    ports: [
      'Port of Alexandria',
      'Port Said (East)',
      'Port Said (West)',
      'Damietta Port'
    ]
  },
  {
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    ports: [
      'Jeddah Islamic Port',
      'King Abdulaziz Port (Dammam)',
      'Yanbu Commercial Port'
    ]
  },
  {
    country: 'South Korea',
    flag: '🇰🇷',
    ports: [
      'Busan Port',
      'Incheon Port',
      'Gwangyang Port'
    ]
  },
  {
    country: 'Japan',
    flag: '🇯🇵',
    ports: [
      'Port of Yokohama',
      'Port of Kobe',
      'Port of Tokyo',
      'Port of Nagoya',
      'Port of Osaka'
    ]
  },
  {
    country: 'Spain',
    flag: '🇪🇸',
    ports: [
      'Port of Valencia',
      'Port of Barcelona',
      'Port of Algeciras'
    ]
  },
  {
    country: 'Italy',
    flag: '🇮🇹',
    ports: [
      'Port of Genoa',
      'Port of Gioia Tauro',
      'Port of Trieste'
    ]
  },
  {
    country: 'South Africa',
    flag: '🇿🇦',
    ports: [
      'Port of Durban',
      'Port of Cape Town',
      'Port of Ngqura / Coega',
      'Port Elizabeth'
    ]
  },
  {
    country: 'Brazil',
    flag: '🇧🇷',
    ports: [
      'Port of Santos',
      'Port of Paranaguá',
      'Port of Rio de Janeiro'
    ]
  },
  {
    country: 'Canada',
    flag: '🇨🇦',
    ports: [
      'Port of Vancouver',
      'Port of Montreal',
      'Port of Halifax'
    ]
  },
  {
    country: 'Australia',
    flag: '🇦🇺',
    ports: [
      'Port of Melbourne',
      'Port of Sydney (Botany)',
      'Port of Brisbane'
    ]
  },
  {
    country: 'Other / Custom Country',
    flag: '🌍',
    ports: [
      'Specify Custom Port'
    ]
  }
];

export function getPortsForCountry(countryName: string): string[] {
  const found = DESTINATION_COUNTRIES_DATA.find(
    c => c.country.toLowerCase() === countryName.toLowerCase()
  );
  if (found) {
    return found.ports;
  }
  return ['Specify Custom Port'];
}
