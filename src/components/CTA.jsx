import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="bg-amber-100 text-white py-16">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl text-cyan-950 md:text-4xl font-bold mb-4">
          Join Our Newsletter
        </h2>
        <p className="text-lg text-cyan-950 mb-6">
          Get the latest trends, exclusive offers, and fashion tips delivered straight to your inbox.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3 max-w-xl mx-auto">
          <Input
  placeholder="Enter your email"
  className="flex-1 text-gray-900 placeholder-gray-500 border border-white rounded-md bg-white"
/>

          <Button className="bg-white text-cyan-950 hover:bg-gray-100 transition">
            Subscribe
          </Button>
        </div>
      </div>
    </section>
  );
}
