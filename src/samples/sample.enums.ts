/**
 * Estados posibles de una muestra.
 */
export enum SampleStatus {
  QUARANTINED = 'Quarantined',
  SCANNING = 'Scanning',
  CATALOGED = 'Cataloged',
  DECOMMISSIONED = 'Decommissioned',
}

/**
 * Propiedades que se pueden detectar en una muestra.
 */
export enum SampleProperty {
  RADIOACTIVE = 'Radioactive',
  ORGANIC = 'Organic',
  CRYSTALLINE = 'Crystalline',
  VOLATILE = 'Volatile',
}

/**
 * Sectores de exploración donde se recolectan las muestras.
 */
export enum ExplorationSector {
  NORTH_CRATER = 'Cráter Norte',
  ALPHA_SUBSURFACE = 'Subsuelo Alpha',
  ABYSSAL_ZONE = 'Zona Abisal',
}
