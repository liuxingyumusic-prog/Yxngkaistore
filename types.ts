
export interface Game {
  id: string;
  name: string;
  region?: string;
  image: string;
  isHot?: boolean;
}

export interface Package {
  id: string;
  amount: string;
  price: number;
  icon: string;
  isHot?: boolean;
  isRecommended?: boolean;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  emoji?: string;
}
