// PROTOTYPE - NOT FOR PRODUCTION
// Question: การจัดร้านและคุมต้นทุนบุฟเฟ่ต์สนุกจนอยากเปิดร้านอีกคืนไหม
// Date: 2026-12-24
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  // the run
  start_money: { value: 6000, min: 2000, max: 20000, step: 500 },   // baht
  goal_money: { value: 15000, min: 8000, max: 60000, step: 1000 },  // baht to win
  nights: { value: 7, min: 3, max: 14, step: 1 },
  night_seconds: { value: 150, min: 60, max: 300, step: 10 },       // open hours, real seconds at speed 1
  rent_base: { value: 400, min: 0, max: 3000, step: 100 },          // baht, first night
  rent_grow: { value: 300, min: 0, max: 1500, step: 50 },           // baht more each night
  // the crowd
  groups_base: { value: 8, min: 2, max: 30, step: 1 },              // groups on night 1
  groups_grow: { value: 4, min: 0, max: 12, step: 1 },              // more groups each night
  wave_night: { value: 3, min: 1, max: 7, step: 1 },                // first night with a big-eater wave
  wave_groups: { value: 3, min: 1, max: 8, step: 1 },               // eater groups in a wave
  fair_price: { value: 190, min: 100, max: 400, step: 5 },          // baht a head guests accept at 3 stars
  demand_slope: { value: 1.6, min: 0, max: 4, step: 0.1 },          // how hard price moves the crowd
  patience: { value: 28, min: 8, max: 80, step: 2 },                // seconds in the queue
  hungry_wait: { value: 18, min: 5, max: 60, step: 1 },             // seconds without food before storming out
  // guests
  walk_speed: { value: 2.3, min: 1, max: 5, step: 0.1 },            // cells per second
  eat_time: { value: 4.5, min: 1, max: 12, step: 0.5 },             // seconds a plate
  eater_speed: { value: 1.7, min: 1, max: 4, step: 0.1 },           // big eater eats this many times faster
  appetite_student: { value: 5, min: 1, max: 15, step: 1 },         // plates
  appetite_family: { value: 3, min: 1, max: 15, step: 1 },
  appetite_eater: { value: 14, min: 3, max: 40, step: 1 },
  appetite_reviewer: { value: 3, min: 1, max: 15, step: 1 },
  near_pull: { value: 0.35, min: 0, max: 2, step: 0.05 },           // how much guests favour the nearest tray
  serve_time: { value: 0.7, min: 0.2, max: 3, step: 0.1 },          // seconds a guest holds a tray
  // food
  tray_size: { value: 14, min: 4, max: 40, step: 1 },               // plates a tray holds
  cost_pork: { value: 22, min: 5, max: 80, step: 1 },               // baht a plate
  cost_veg: { value: 8, min: 1, max: 50, step: 1 },
  cost_rice: { value: 6, min: 1, max: 50, step: 1 },
  cost_shrimp: { value: 40, min: 5, max: 120, step: 1 },
  cost_cheese: { value: 16, min: 1, max: 80, step: 1 },
  rice_fill: { value: 2.2, min: 1, max: 5, step: 0.1 },             // plates of appetite one plate of rice fills
  // building
  price_table: { value: 900, min: 100, max: 3000, step: 50 },
  price_pork: { value: 400, min: 50, max: 3000, step: 50 },
  price_veg: { value: 250, min: 50, max: 3000, step: 50 },
  price_rice: { value: 300, min: 50, max: 3000, step: 50 },
  price_shrimp: { value: 700, min: 50, max: 3000, step: 50 },
  price_cheese: { value: 500, min: 50, max: 3000, step: 50 },
  price_sauce: { value: 450, min: 50, max: 3000, step: 50 },
  price_lamp: { value: 200, min: 50, max: 3000, step: 50 },
  sell_back: { value: 0.7, min: 0, max: 1, step: 0.05 },
  // staff
  wage_runner: { value: 350, min: 50, max: 1500, step: 50 },        // baht a night
  wage_cleaner: { value: 300, min: 50, max: 1500, step: 50 },
  owner_speed: { value: 3.4, min: 1, max: 8, step: 0.1 },           // cells per second
  staff_speed: { value: 2.8, min: 1, max: 8, step: 0.1 },
  clean_time: { value: 2.4, min: 0.5, max: 8, step: 0.1 },          // seconds
  load_time: { value: 0.9, min: 0.2, max: 5, step: 0.1 },           // seconds at the kitchen
};
