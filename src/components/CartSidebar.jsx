import { useSelector, useDispatch } from "react-redux";
import { removeItem, clearCart } from "@/store/cartSlice";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, X } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function CartSidebar({ totalQuantity }) {
  const { items, totalAmount } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <Sheet>
      {/* Trigger Button */}
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="relative flex items-center gap-2"
        >
          <ShoppingCart size={18} />
          <span className="hidden sm:inline font-medium">Cart</span>
          {totalQuantity > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.2 }}
              className="absolute -top-2 -right-2"
            >
              <Badge className="text-xs px-1.5 py-0.5 h-5 w-5 flex items-center justify-center rounded-full bg-blue-800 text-white">
                {totalQuantity}
              </Badge>
            </motion.div>
          )}
        </Button>
      </SheetTrigger>

      {/* Sidebar */}
      <SheetContent
        side="right"
        className="bg-white text-black w-[380px] sm:w-[420px] flex flex-col justify-between p-6"
      >
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">🛍️ Your Cart</h2>
            {items.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => dispatch(clearCart())}
                className="text-red-500 hover:text-red-600"
              >
                Clear
              </Button>
            )}
          </div>

          {/* Cart Items */}
          {items.length === 0 ? (
            <p className="text-gray-500 text-center mt-10">Your cart is empty 😔</p>
          ) : (
            <div className="flex flex-col gap-4 overflow-y-auto max-h-[60vh] pr-2">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between border-b pb-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-14 h-14 object-cover rounded-md border"
                    />
                    <div>
                      <h4 className="text-sm font-semibold">{item.title}</h4>
                      <p className="text-xs text-gray-500">${item.price}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>

                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => dispatch(removeItem(item.id))}
                    className="text-gray-500 hover:text-red-500"
                  >
                    <X size={16} />
                  </Button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Footer: Subtotal + View Cart */}
        {items.length > 0 && (
          <div className="mt-6 border-t pt-4 space-y-3">
            <div className="flex justify-between text-sm font-medium">
              <span>Subtotal</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>

            <div className="flex flex-col gap-2">
              {/* ✅ Close sidebar when navigating */}
              <SheetClose asChild>
                <Button asChild variant="secondary" className="w-full">
                  <Link to="/cart">View Cart</Link>
                </Button>
              </SheetClose>

              <SheetClose asChild>
                <Button asChild className="w-full">
                  <Link to="/checkout">Proceed to Checkout</Link>
                </Button>
              </SheetClose>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
