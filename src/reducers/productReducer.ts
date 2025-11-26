import { Product } from "../types/Product";

// Đặt tên type Action rõ ràng
export type ProductAction =
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "UPDATE_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: number }
  | { type: "SET_PRODUCTS"; payload: Product[] };

// Reducer
export const productReducer = (state: Product[], action: ProductAction): Product[] => {
  switch (action.type) {
    case "SET_PRODUCTS":
      return action.payload;
    case "ADD_PRODUCT":
      return [...state, action.payload];
    case "UPDATE_PRODUCT":
      return state.map((p) => (p.id === action.payload.id ? action.payload : p));
    case "DELETE_PRODUCT":
      return state.filter((p) => p.id !== action.payload);
    default:
      return state;
  }
};
