import type { HassEntity } from 'home-assistant-js-websocket';
import { Cloud } from 'lucide-react';
import { EntityCard } from '@/components/shared/EntityCard';

interface ForecastItem {
  datetime: string;
  temperature: number;
  condition: string;
}

interface WeatherCardProps {
  entity: HassEntity;
}

export function WeatherCard({ entity }: WeatherCardProps) {
  const condition = entity.state;
  const temp = entity.attributes.temperature as number | undefined;
  const humidity = entity.attributes.humidity as number | undefined;
  const forecast = (entity.attributes.forecast as ForecastItem[] | undefined)?.slice(0, 5) ?? [];

  return (
    <EntityCard>
      <div className="flex items-center gap-3">
        <Cloud className="h-6 w-6 text-blue-400" />
        <div>
          <p className="font-medium">{entity.attributes.friendly_name}</p>
          <p className="text-sm capitalize text-muted-foreground">{condition}</p>
        </div>
      </div>
      <div className="mt-3 flex gap-6">
        {temp != null && (
          <div>
            <p className="text-2xl font-bold">{temp}°</p>
            <p className="text-xs text-muted-foreground">Temperature</p>
          </div>
        )}
        {humidity != null && (
          <div>
            <p className="text-2xl font-bold">{humidity}%</p>
            <p className="text-xs text-muted-foreground">Humidity</p>
          </div>
        )}
      </div>
      {forecast.length > 0 && (
        <div className="mt-3 flex gap-3 overflow-x-auto">
          {forecast.map((f) => (
            <div
              key={f.datetime}
              className="flex min-w-[4.5rem] flex-col items-center rounded-lg bg-secondary p-2"
            >
              <p className="text-xs text-muted-foreground">
                {new Date(f.datetime).toLocaleDateString(undefined, { weekday: 'short' })}
              </p>
              <p className="text-sm font-semibold">{f.temperature}°</p>
              <p className="text-xs capitalize text-muted-foreground">{f.condition}</p>
            </div>
          ))}
        </div>
      )}
    </EntityCard>
  );
}
