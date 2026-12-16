/**
 * Lifecycle states supported for a geological or biological sample.
 */
export enum SampleStatus {
  QUARANTINED = 'Quarantined',
  SCANNING = 'Scanning',
  CATALOGED = 'Cataloged',
  DECOMMISSIONED = 'Decommissioned',
}

/**
 * Detected properties that may be associated with a sample.
 */
export enum SampleProperty {
  RADIOACTIVE = 'Radioactive',
  ORGANIC = 'Organic',
  CRYSTALLINE = 'Crystalline',
  VOLATILE = 'Volatile',
}

/**
 * Exploration sectors in which samples can be collected.
 */
export enum ExplorationSector {
  NORTH_CRATER = 'Cráter Norte',
  ALPHA_SUBSURFACE = 'Subsuelo Alpha',
  ABYSSAL_ZONE = 'Zona Abisal',
}
