import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ShoppingBag, Heart, Users, Star } from "lucide-react";

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-background text-foreground"
    >
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center py-20 px-6 bg-linear-to-b from-primary/10 to-background">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-bold text-primary mb-4"
        >
          About <span className="text-foreground">Style.in</span>
        </motion.h1>
        <p className="max-w-2xl text-muted-foreground text-lg">
          Welcome to <span className="font-semibold">Style.in</span> — where fashion meets innovation.  
          We bring you curated styles, quality products, and a smooth shopping experience.
        </p>
        <Button asChild className="mt-6">
          <Link to="/shop">Explore Our Collection</Link>
        </Button>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 px-6 md:px-16 grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        <Card className="hover:shadow-md transition">
          <CardContent className="p-6 text-center">
            <ShoppingBag className="w-10 h-10 mx-auto text-primary mb-3" />
            <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
            <p className="text-muted-foreground">
              To make shopping smarter, easier, and more personal for every customer.  
              We combine design, technology, and quality for an unmatched experience.
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition">
          <CardContent className="p-6 text-center">
            <Heart className="w-10 h-10 mx-auto text-primary mb-3" />
            <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
            <p className="text-muted-foreground">
              To become the most trusted eCommerce platform for lifestyle products  
              — empowering individuality and confidence through fashion.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Values Section */}
      <section className="bg-muted/20 py-16 px-6 md:px-16">
        <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              icon: <Users className="w-8 h-8 text-primary" />,
              title: "Customer First",
              desc: "We listen, we care, and we deliver value in every interaction.",
            },
            {
              icon: <Star className="w-8 h-8 text-primary" />,
              title: "Quality Driven",
              desc: "We ensure every product and service meets premium standards.",
            },
            {
              icon: <Heart className="w-8 h-8 text-primary" />,
              title: "Passion for Fashion",
              desc: "We celebrate creativity and individuality in every collection.",
            },
          ].map((value, idx) => (
            <Card
              key={idx}
              className="text-center hover:shadow-lg transition-transform hover:-translate-y-1"
            >
              <CardContent className="p-6 flex flex-col items-center gap-3">
                {value.icon}
                <h4 className="font-semibold text-lg">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Join Our Style Journey ✨</h2>
        <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
          Discover exclusive deals, seasonal drops, and community events by subscribing to our newsletter.
        </p>
        <Button asChild>
          <Link to="/shop">Start Shopping</Link>
        </Button>
      </section>
    </motion.div>
  );
}
