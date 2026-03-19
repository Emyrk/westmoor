import { useHAStore } from './ha-store';
import { makeDemoEntities } from './demo-data';

/**
 * Activates demo mode: loads fake entities into the store and overrides
 * callService so every interaction updates local state immediately.
 */
export function startDemoMode() {
  const store = useHAStore.getState();

  // Load fake entities
  store.setEntities(makeDemoEntities());
  store.setConnected(true); // show "Connected" indicator

  // Override callService with a local mock
  useHAStore.setState({
    callService: async (domain, service, serviceData, target) => {
      const entityId = target?.entity_id;
      if (!entityId) return;

      useHAStore.setState((state) => {
        const entities = { ...state.entities };
        const entity = entities[entityId];
        if (!entity) return state;

        const updated = { ...entity, attributes: { ...entity.attributes } };

        if (domain === 'light') {
          if (service === 'turn_off') {
            updated.state = 'off';
            updated.attributes.brightness = null;
          } else if (service === 'turn_on') {
            updated.state = 'on';
            if (serviceData?.brightness_pct !== undefined) {
              updated.attributes.brightness = Math.round(
                ((serviceData.brightness_pct as number) / 100) * 255,
              );
            } else if (updated.attributes.brightness == null) {
              updated.attributes.brightness = 255; // default full on
            }
            if (serviceData?.color_temp_kelvin !== undefined) {
              updated.attributes.color_temp_kelvin = serviceData.color_temp_kelvin as number;
            }
          }
        }

        if (domain === 'lock') {
          if (service === 'lock') updated.state = 'locked';
          if (service === 'unlock') updated.state = 'unlocked';
        }

        if (domain === 'climate' && service === 'set_temperature') {
          if (serviceData?.temperature !== undefined) {
            updated.attributes.temperature = serviceData.temperature as number;
          }
        }

        entities[entityId] = updated;
        return { entities };
      });
    },
  });
}

/** Returns true when demo mode should be used */
export function isDemoMode(): boolean {
  return (
    import.meta.env.VITE_DEMO_MODE === 'true' ||
    !import.meta.env.VITE_HA_TOKEN
  );
}
