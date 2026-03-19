import type { HassEntities } from 'home-assistant-js-websocket';

/** Baseline demo entity set – mutated in place by the mock callService */
export function makeDemoEntities(): HassEntities {
  return {
    // ── Lights ────────────────────────────────────────────────────────────────
    'light.living_room_ceiling': {
      entity_id: 'light.living_room_ceiling',
      state: 'on',
      attributes: {
        friendly_name: 'Living Room Ceiling',
        brightness: 204, // ~80%
        color_mode: 'color_temp',
        color_temp_kelvin: 3500,
        min_color_temp_kelvin: 2700,
        max_color_temp_kelvin: 6500,
        supported_features: 44,
      },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '1', parent_id: null, user_id: null },
    },
    'light.kitchen_under_cabinet': {
      entity_id: 'light.kitchen_under_cabinet',
      state: 'on',
      attributes: {
        friendly_name: 'Kitchen Under Cabinet',
        brightness: 128, // ~50%
        color_mode: 'brightness',
        supported_features: 1,
      },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '2', parent_id: null, user_id: null },
    },
    'light.bedroom_lamp': {
      entity_id: 'light.bedroom_lamp',
      state: 'off',
      attributes: {
        friendly_name: 'Bedroom Lamp',
        brightness: null,
        color_mode: 'brightness',
        supported_features: 1,
      },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '3', parent_id: null, user_id: null },
    },
    'light.office_desk': {
      entity_id: 'light.office_desk',
      state: 'on',
      attributes: {
        friendly_name: 'Office Desk',
        brightness: 255,
        color_mode: 'color_temp',
        color_temp_kelvin: 5500,
        min_color_temp_kelvin: 2700,
        max_color_temp_kelvin: 6500,
        supported_features: 44,
      },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '4', parent_id: null, user_id: null },
    },
    'light.bathroom_vanity': {
      entity_id: 'light.bathroom_vanity',
      state: 'off',
      attributes: {
        friendly_name: 'Bathroom Vanity',
        brightness: null,
        color_mode: 'brightness',
        supported_features: 1,
      },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '5', parent_id: null, user_id: null },
    },

    // ── Climate ───────────────────────────────────────────────────────────────
    'climate.main_thermostat': {
      entity_id: 'climate.main_thermostat',
      state: 'heat',
      attributes: {
        friendly_name: 'Main Thermostat',
        current_temperature: 19.5,
        temperature: 21,
        hvac_modes: ['off', 'heat', 'cool', 'heat_cool'],
        hvac_action: 'heating',
        min_temp: 10,
        max_temp: 30,
        target_temp_step: 0.5,
        unit_of_measurement: '°C',
      },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '10', parent_id: null, user_id: null },
    },

    // ── Weather ───────────────────────────────────────────────────────────────
    'weather.home': {
      entity_id: 'weather.home',
      state: 'partlycloudy',
      attributes: {
        friendly_name: 'Home Weather',
        temperature: 14,
        humidity: 62,
        pressure: 1013,
        wind_speed: 18,
        wind_bearing: 230,
        visibility: 16,
        forecast: [
          { datetime: dayOffset(1), condition: 'sunny',        temperature: 17, templow: 9  },
          { datetime: dayOffset(2), condition: 'cloudy',       temperature: 13, templow: 7  },
          { datetime: dayOffset(3), condition: 'rainy',        temperature: 11, templow: 6  },
          { datetime: dayOffset(4), condition: 'partlycloudy', temperature: 15, templow: 8  },
          { datetime: dayOffset(5), condition: 'sunny',        temperature: 19, templow: 10 },
        ],
      },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '20', parent_id: null, user_id: null },
    },

    // ── Security – locks ──────────────────────────────────────────────────────
    'lock.front_door': {
      entity_id: 'lock.front_door',
      state: 'locked',
      attributes: { friendly_name: 'Front Door' },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '30', parent_id: null, user_id: null },
    },
    'lock.back_door': {
      entity_id: 'lock.back_door',
      state: 'unlocked',
      attributes: { friendly_name: 'Back Door' },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '31', parent_id: null, user_id: null },
    },

    // ── Security – binary sensors ─────────────────────────────────────────────
    'binary_sensor.front_door_contact': {
      entity_id: 'binary_sensor.front_door_contact',
      state: 'off', // off = closed
      attributes: { friendly_name: 'Front Door', device_class: 'door' },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '40', parent_id: null, user_id: null },
    },
    'binary_sensor.living_room_motion': {
      entity_id: 'binary_sensor.living_room_motion',
      state: 'on', // on = motion detected
      attributes: { friendly_name: 'Living Room Motion', device_class: 'motion' },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '41', parent_id: null, user_id: null },
    },
    'binary_sensor.garage_door': {
      entity_id: 'binary_sensor.garage_door',
      state: 'off',
      attributes: { friendly_name: 'Garage Door', device_class: 'garage_door' },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '42', parent_id: null, user_id: null },
    },
    'binary_sensor.back_window': {
      entity_id: 'binary_sensor.back_window',
      state: 'off',
      attributes: { friendly_name: 'Back Window', device_class: 'window' },
      last_changed: new Date().toISOString(),
      last_updated: new Date().toISOString(),
      context: { id: '43', parent_id: null, user_id: null },
    },
  };
}

function dayOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
}
