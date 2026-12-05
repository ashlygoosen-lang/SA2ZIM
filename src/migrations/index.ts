import * as migration_20261202_172739_initial from './20261202_172739_initial';
import * as migration_20261204_090451_reviews_paystack_wishlist from './20261204_090451_reviews_paystack_wishlist';
import * as migration_20261204_191445_bundles_subscribers from './20261204_191445_bundles_subscribers';

export const migrations = [
  {
    up: migration_20261202_172739_initial.up,
    down: migration_20261202_172739_initial.down,
    name: '20261202_172739_initial',
  },
  {
    up: migration_20261204_090451_reviews_paystack_wishlist.up,
    down: migration_20261204_090451_reviews_paystack_wishlist.down,
    name: '20261204_090451_reviews_paystack_wishlist',
  },
  {
    up: migration_20261204_191445_bundles_subscribers.up,
    down: migration_20261204_191445_bundles_subscribers.down,
    name: '20261204_191445_bundles_subscribers'
  },
];
