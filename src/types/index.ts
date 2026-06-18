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

export interface CartItem extends Plant {
  amount: number;
}

export interface Cart {
  items: CartItem[];
}

export interface ShoppingListProps {
  cart: Cart;
  addToCart: (item: CartItem) => void;
}

export interface PaymentResponse {
  success: boolean;
  transactionId: string;
  amount: number;
  currency: string;
  status: string;
  timestamp: string;
}

export interface PaymentFormProps {
  amount: number;
  onSuccess: (result: PaymentResponse) => void;
  onCancel: () => void;
}

export interface PaymentFormData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

export interface PaymentData extends PaymentFormData {
  amount: number;
}

export interface ValidationResponse {
  valid: boolean;
}

export interface CartPageProps {
  cart: CartItem[];
  clearCart: () => void;
  updateQuantity: (plantName: string, newAmount: number) => void;
}
