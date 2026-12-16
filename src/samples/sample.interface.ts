import {
  ExplorationSector,
  SampleProperty,
  SampleStatus,
} from './sample.enums';

/**
 * Catalog entry returned by the sample service and REST API.
 */
export interface Sample {
  /** Unique server-generated identifier. */
  id: string;
  title: string;
  description: string;
  status: SampleStatus;
  properties: SampleProperty[];
  collectedAt: string;
  sector: ExplorationSector;
}
