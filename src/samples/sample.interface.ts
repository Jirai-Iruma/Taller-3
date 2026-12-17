import {
  ExplorationSector,
  SampleProperty,
  SampleStatus,
} from './sample.enums';

/**
 * Muestra del catálogo que devuelven el servicio y las APIs.
 */
export interface Sample {
  /** Identificador único generado por el servidor. */
  id: string;
  title: string;
  description: string;
  status: SampleStatus;
  properties: SampleProperty[];
  collectedAt: string;
  sector: ExplorationSector;
}
