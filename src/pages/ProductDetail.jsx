import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/store/cartSlice";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { getProduct } from "@/lib/api";

export default function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("black");
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const authUser = useSelector((state) => state.auth?.user);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productData = await getProduct(id);
        setProduct({
          ...productData,
          rating: productData.rating || 4.6,
          numReviews: productData.numReviews || 0,
          description: productData.description || "Experience high-quality performance with this product.",
          colors: ["black", "white", "gray"], // Default colors since not in schema
        });
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg">Loading product...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg text-red-500">{error || 'Product not found'}</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Product Images */}
      <div className="space-y-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-[480px] object-cover rounded-2xl shadow-md"
        />
        <div className="flex gap-3">
          <img
            src={product.image}
            alt="preview"
            className="w-24 h-24 object-cover rounded-lg border hover:border-primary cursor-pointer"
          />
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-5">
        <h1 className="text-3xl font-semibold tracking-tight">
          {product.name}
        </h1>

        {/* Rating */}
        <div className="flex items-center gap-2 text-yellow-500">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={20}
              fill={i < Math.round(product.rating) ? "#facc15" : "none"}
            />
          ))}
          <span className="text-sm text-muted-foreground">
            ({product.reviews} reviews)
          </span>
        </div>

        <p className="text-2xl font-bold text-primary">${product.price}</p>

        <Separator />

        {/* Color Options */}
        <div>
          <p className="font-medium mb-2">Color:</p>
          <div className="flex gap-3">
            {product.colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-8 h-8 rounded-full border-2 ${
                  selectedColor === color ? "border-primary" : "border-gray-300"
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="flex items-center gap-3 mt-4">
          <Button
            variant="outline"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >
            -
          </Button>
          <Input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value))}
            className="w-16 text-center"
          />
          <Button variant="outline" onClick={() => setQuantity(quantity + 1)}>
            +
          </Button>
        </div>

        {/* Actions */}
        <div className="flex gap-4 mt-6">
          <Button
            className="flex items-center gap-2"
            onClick={() => {
              if (!authUser) {
                navigate('/login');
                return;
              }
              dispatch(addToCart({
                id: product._id,
                title: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
              }));
              toast.success("Added to cart!");
            }}
          >
            <ShoppingCart size={18} />
            Add to Cart
          </Button>
          <Button variant="secondary" className="flex items-center gap-2">
            <Heart size={18} />
            Wishlist
          </Button>
        </div>

        {/* Description */}
        <div className="mt-8">
          <h3 className="font-semibold mb-2 text-lg">Product Description</h3>
          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
}
