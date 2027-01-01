export type AtmosphereId =
  | 'spring'
  | 'summer'
  | 'autumn'
  | 'halloween'
  | 'christmas'
  | 'winter';

/** What is painted: a season, or no ambiance at all. */
export type ActiveAtmosphere = AtmosphereId | 'none';

/** What the visitor picks; `auto` follows the date. */
export type AmbianceChoice = ActiveAtmosphere | 'auto';

export type ParticleProfile = {
  count: number;
  sizeMin: number;
  sizeRange: number;
  driftSpan: number;
  opacityMin: number;
  opacityRange: number;
};

export type AtmosphereMeta = {
  particles: ParticleProfile;
  lights?: boolean;
};

export type LightCluster = {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
};
