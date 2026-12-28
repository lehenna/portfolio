export type AtmosphereId =
  | 'spring'
  | 'summer'
  | 'autumn'
  | 'halloween'
  | 'christmas'
  | 'winter';

export type ParticleProfile = {
  count: number;
  sizeMin: number;
  sizeRange: number;
  driftSpan: number;
  opacityMin: number;
  opacityRange: number;
};

export type AtmosphereMeta = {
  labelEs: string;
  labelEn: string;
  particles: ParticleProfile;
  lights?: boolean;
};

export type LightCluster = {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
};
