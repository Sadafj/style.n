import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "@/store/cartSlice";
import { Button } from "@/components/ui/button";

export default function Cart() {
  const { items, totalAmount } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  if (!items.length)
    return <div className="text-center py-20 text-gray-600">Your cart is empty 🛒</div>;

  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <h2 className="text-3xl font-bold mb-6">Shopping Cart</h2>
      <ul className="divide-y">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between py-4">
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-16 h-16 rounded" />
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p>${item.price} × {item.quantity}</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Remove
            </Button>
          </li>
        ))}
      </ul>
      <div className="flex justify-between items-center mt-6">
        <p className="text-xl font-semibold">Total: ${totalAmount.toFixed(2)}</p>
        <Button onClick={() => dispatch(clearCart())}>Clear Cart</Button>
      </div>
    </div>
  );
}
