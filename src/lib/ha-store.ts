import { create } from 'zustand';
import type { Connection, HassEntities } from 'home-assistant-js-websocket';
import { callService } from './ha-client';

interface HAStore {
  entities: HassEntities;
  conn: Connection | null;
  connected: boolean;
  setEntities: (entities: HassEntities) => void;
  setConn: (conn: Connection) => void;
  setConnected: (connected: boolean) => void;
  callService: (
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: { entity_id: string },
  ) => Promise<void>;
}

export const useHAStore = create<HAStore>((set, get) => ({
  entities: {},
  conn: null,
  connected: false,
  setEntities: (entities) => set({ entities }),
  setConn: (conn) => set({ conn }),
  setConnected: (connected) => set({ connected }),
  callService: async (domain, service, serviceData, target) => {
    const { conn } = get();
    if (!conn) throw new Error('Not connected to Home Assistant');
    await callService(conn, domain, service, serviceData, target);
  },
}));
