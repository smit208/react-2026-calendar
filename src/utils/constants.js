/*
  utils/constants.js

  Pulled all the lookup data out of App.jsx once it started getting long.
  Month names, image paths, day labels — none of that is logic, it's just
  data, and it doesn't belong mixed in with state and event handlers.
  Also makes it easy to change the year range in one place without hunting
  through component files.
*/

// month images — keys match month index (0 = January)
export const MONTH_IMAGES = {
  0:  '/images/jan.jpg',
  1:  '/images/feb.jpg',
  2:  '/images/mar.jpg',
  3:  '/images/apr.jpg',
  4:  '/images/may.jpg',
  5:  '/images/jun.jpg',
  6:  '/images/jul.jpg',
  7:  '/images/aug.jpg',
  8:  '/images/sep.jpg',
  9:  '/images/oct.jpg',
  10: '/images/nov.jpg',
  11: '/images/dec.jpg',
}

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April',
  'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December',
]

export const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// calendar is fixed to 2026 only — not a user-facing setting
export const START_YEAR = 2026
export const END_YEAR   = 2026
