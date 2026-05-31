export const mockRoutes = [
  {
    id: 1,
    type: 'bus',
    departure: {
      city: 'Кишинев',
      station: 'Северный автовокзал',
      time: '08:00'
    },
    arrival: {
      city: 'Бельцы',
      station: 'Автовокзал Бельцы',
      time: '10:30'
    },
    duration: '2ч 30м',
    price: '150 MDL',
    company: 'AutoMoldova',
    seatsAvailable: 12,
    rating: 4.8
  },
  {
    id: 2,
    type: 'train',
    departure: {
      city: 'Кишинев',
      station: 'Железнодорожный вокзал',
      time: '09:15'
    },
    arrival: {
      city: 'Тирасполь',
      station: 'Ж/Д Вокзал Тирасполь',
      time: '11:45'
    },
    duration: '2ч 30м',
    price: '90 MDL',
    company: 'Calea Ferată din Moldova',
    seatsAvailable: 45,
    rating: 4.2
  },
  {
    id: 3,
    type: 'minibus',
    departure: {
      city: 'Кишинев',
      station: 'Южный автовокзал',
      time: '10:00'
    },
    arrival: {
      city: 'Кагул',
      station: 'Автовокзал Кагул',
      time: '13:00'
    },
    duration: '3ч 00м',
    price: '180 MDL',
    company: 'SudTrans',
    seatsAvailable: 4,
    rating: 4.5
  },
  {
    id: 4,
    type: 'bus',
    departure: {
      city: 'Кишинев',
      station: 'Северный автовокзал',
      time: '12:30'
    },
    arrival: {
      city: 'Сороки',
      station: 'Автовокзал Сороки',
      time: '15:15'
    },
    duration: '2ч 45м',
    price: '160 MDL',
    company: 'NordExpress',
    seatsAvailable: 20,
    rating: 4.6
  },
  {
    id: 5,
    type: 'minibus',
    departure: {
      city: 'Оргеев',
      station: 'Автовокзал Оргеев',
      time: '14:00'
    },
    arrival: {
      city: 'Кишинев',
      station: 'Северный автовокзал',
      time: '14:50'
    },
    duration: '50м',
    price: '60 MDL',
    company: 'OrheiTrans',
    seatsAvailable: 2,
    rating: 4.1
  }
];
