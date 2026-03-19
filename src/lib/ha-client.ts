import {
  createConnection,
  createLongLivedTokenAuth,
  subscribeEntities,
  callService as haCallService,
  type Connection,
  type HassEntities,
} from 'home-assistant-js-websocket';
import { useHAStore } from './ha-store';

export async function connectHA(): Promise<Connection> {
  const url = import.meta.env.VITE_HA_URL as string;
  const token = import.meta.env.VITE_HA_TOKEN as string;

  if (!url || !token) {
    throw new Error('VITE_HA_URL and VITE_HA_TOKEN must be set in .env');
  }

  const auth = createLongLivedTokenAuth(url, token);
  const conn = await createConnection({ auth });

  const store = useHAStore.getState();
  store.setConn(conn);
  store.setConnected(true);

  conn.addEventListener('disconnected', () => {
    useHAStore.getState().setConnected(false);
  });

  conn.addEventListener('ready', () => {
    useHAStore.getState().setConnected(true);
  });

  subscribeEntities(conn, (entities: HassEntities) => {
    useHAStore.getState().setEntities(entities);
  });

  return conn;
}

export async function callService(
  conn: Connection,
  domain: string,
  service: string,
  data?: Record<string, unknown>,
  target?: { entity_id: string },
) {
  return haCallService(conn, domain, service, data, target);
}
