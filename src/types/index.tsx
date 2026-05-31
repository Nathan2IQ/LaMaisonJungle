export interface Plant {
  id: number;
  name: string;
  category: string;
  light: number;
  water: number;
  description: string;
  price: number;
  cover: string;
}

export interface CartItem {
  plant: Plant;
  amount: number;
}

export type ButtonClickEvent = React.MouseEvent<HTMLButtonElement>;
