export type LngLat = [number, number]; // longitude first

interface Profile {
  id: string;
  name: string;
  intro: string;
  continent: string;
  country: string;
  city: string;
  position: LngLat;
  keywords: string[];
  imageUrl?: string;
  website?: string;
  instagram?: string;
  rippleCount: number;
}

export interface Changemaker extends Profile {
  kind: 'changemaker';
  founder: string;
  sdgs: number[];
}

export interface Artist extends Profile {
  kind: 'artist';
  gallery: string[];
}

export type Pin = Changemaker | Artist;

export interface Ripple {
  id: string;
  changemakerId: string;
  artistId: string;
  supporterPosition: LngLat; // approximate, opted in
  sdg: number;
}