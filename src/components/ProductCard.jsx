import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/store/cartSlice";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function ProductCard({ id, name, price, image }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authUser = useSelector((state) => state.auth?.user);

  return (
    <Card className="hover:shadow-lg transition">
      <img src={image} alt={name} className="h-48 w-full object-cover rounded-t-xl" />
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg">{name}</h3>
        <p className="text-gray-500 mb-3">${price}</p>
        <div className="flex gap-2">
          <Button onClick={() => {
            if (!authUser) {
              navigate('/login');
              return;
            }
            dispatch(addToCart({ id, title: name, price, image }));
            toast.success("Added to cart!");
          }}>
            Add to Cart
          </Button>
          <Button variant="outline" asChild>
            <Link to={`/product/${id}`}>View</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
