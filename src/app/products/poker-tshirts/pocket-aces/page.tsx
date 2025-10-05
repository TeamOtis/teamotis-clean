"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ShoppingCart, 
  ExternalLink, 
  Star, 
  Truck, 
  Shield, 
  Heart,
  Share2,
  Facebook,
  Twitter
} from "lucide-react";
import Link from "next/link";

export default function PocketAcesTShirt() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/">
                <h1 className="text-xl font-bold text-gray-900">TEAM OTIS</h1>
              </Link>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-900 hover:text-gray-600">Home</Link>
              <Link href="/blog" className="text-gray-900 hover:text-gray-600">Blog</Link>
              <Link href="https://team-otis.printify.me/" className="text-gray-900 hover:text-gray-600">Printify Store</Link>
              <Link href="/general-8" className="text-gray-900 hover:text-gray-600">Keystone Horses Oracle Deck</Link>
              <Link href="/benjamin-franklin" className="text-gray-900 hover:text-gray-600">Benjamin Franklin 365</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li><Link href="/" className="hover:text-gray-900">Home</Link></li>
            <li>/</li>
            <li><Link href="/products" className="hover:text-gray-900">Products</Link></li>
            <li>/</li>
            <li><Link href="/products/poker-tshirts" className="hover:text-gray-900">Poker T-Shirts</Link></li>
            <li>/</li>
            <li className="text-gray-900">Pocket Aces T-Shirt</li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="space-y-4">
        <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
          <img 
            src="https://images-api.printify.com/mockup/66773603b8373016a206a1de/18102/92547/pocket-bullets-unisex-jersey-short-sleeve-tee_1725030708402.jpg?camera_label=front&s=400"
            alt="Pocket Bullets T-Shirt"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
          <div className="text-center hidden">
            <div className="text-8xl mb-4">🃏</div>
            <p className="text-gray-600">Pocket Bullets T-Shirt</p>
            <p className="text-sm text-gray-500">Premium Quality Design</p>
          </div>
        </div>
            
            {/* Social Sharing */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Share:</span>
              <Button variant="outline" size="sm">
                <Facebook className="mr-2 h-4 w-4" />
                Facebook
              </Button>
              <Button variant="outline" size="sm">
                <Twitter className="mr-2 h-4 w-4" />
                Twitter
              </Button>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Pocket Bullets Poker T-Shirt | Premium Unisex Jersey
              </h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">(127 reviews)</span>
                <Badge variant="outline">Best Seller</Badge>
              </div>
              <p className="text-2xl font-bold text-gray-900">$24.00</p>
            </div>

            {/* Product Description */}
            <div className="prose prose-sm">
              <p className="text-gray-700 mb-4">
                Show off your poker skills with this premium Pocket Bullets t-shirt! Perfect for poker players, card game enthusiasts, and anyone who loves the thrill of the game. This high-quality unisex jersey features a bold pocket bullets design that's sure to turn heads at the poker table or anywhere you go.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Features:</h3>
              <ul className="space-y-1 text-gray-700">
                <li>• Premium unisex jersey material</li>
                <li>• Comfortable fit for men and women</li>
                <li>• High-quality printing that won't fade</li>
                <li>• Perfect for poker nights and casual wear</li>
                <li>• Available in multiple sizes</li>
              </ul>
            </div>

            {/* Size Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Size</label>
              <div className="grid grid-cols-6 gap-2">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                  <button
                    key={size}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Purchase Button */}
            <div>
              <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                <a href="https://team-otis.printify.me/product/9461495/pocket-bullets-unisex-jersey-short-sleeve-tee" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  View Product on Printify
                </a>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <Truck className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                <p className="text-xs text-gray-600">Fast Shipping</p>
              </div>
              <div className="text-center">
                <Shield className="h-6 w-6 mx-auto mb-2 text-green-600" />
                <p className="text-xs text-gray-600">Secure Payment</p>
              </div>
              <div className="text-center">
                <Heart className="h-6 w-6 mx-auto mb-2 text-red-600" />
                <p className="text-xs text-gray-600">Quality Guarantee</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Poker T-Shirts</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "Pocket Rockets T-Shirt", price: "$24.00", href: "https://team-otis.printify.me/product/8912560/pocket-rockets-unisex-jersey-short-sleeve-tee", image: "🚀" },
              { name: "Pocket Jacks T-Shirt", price: "$24.00", href: "https://team-otis.printify.me/product/9872266/pocket-jacks-unisex-jersey-short-sleeve-tee", image: "https://images-api.printify.com/mockup/6685bc29b3121b2965021e2b/61823/92547/pocket-jacks-unisex-jersey-short-sleeve-tee_1725751936818.jpg?camera_label=front&s=400" },
              { name: "Pocket Tens T-Shirt", price: "$24.00", href: "https://team-otis.printify.me/product/8916571/pocket-tens-unisex-jersey-short-sleeve-tee", image: "https://images-api.printify.com/mockup/6661f5dd23d1a326b001d83b/18446/92547/pocket-tens-unisex-jersey-short-sleeve-tee_1725050334769.jpg?camera_label=front&s=400" },
              { name: "Pocket Nines T-Shirt", price: "$24.00", href: "https://team-otis.printify.me/product/9751345/pocket-nines-unisex-jersey-short-sleeve-tee", image: "https://images-api.printify.com/mockup/66819153b59b3588aa09597a/18398/92547/pocket-nines-unisex-jersey-short-sleeve-tee_1724991838493.jpg?camera_label=front&s=400" }
            ].map((product, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <div className="text-center hidden">
                      <div className="text-4xl mb-2">🃏</div>
                      <p className="text-sm text-gray-600">{product.name}</p>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-lg font-bold text-gray-900 mb-4">{product.price}</p>
                  <Button size="sm" className="w-full" asChild>
                    <a href={product.href} target="_blank" rel="noopener noreferrer">View Product</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-16 prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Why Choose Our Pocket Bullets Poker T-Shirt?
          </h2>
          
          <p className="text-gray-700 mb-4">
            Our Pocket Bullets t-shirt is designed for serious poker players and card game enthusiasts. The pocket bullets, also known as "pocket aces" in poker slang, represent the strongest starting hand in Texas Hold'em poker. Wearing this t-shirt shows you understand the game and appreciate the power of this legendary hand.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Perfect for Poker Players</h3>
          <p className="text-gray-700 mb-4">
            Whether you're playing in a home game, casino, or online poker tournament, this Pocket Bullets t-shirt is the perfect way to show your love for the game. The design is bold enough to make a statement but subtle enough for everyday wear.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">High-Quality Materials</h3>
          <p className="text-gray-700 mb-4">
            Made from premium unisex jersey material, this t-shirt is comfortable, durable, and perfect for any occasion. The high-quality printing ensures the design will look great wash after wash, making it a long-lasting addition to your wardrobe.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">TEAM OTIS</h2>
            <p className="text-gray-600 mb-2">teamotis1313@gmail.com</p>
            <p className="text-gray-600">California, USA</p>
            <div className="mt-4">
              <Link href="https://team-otis.printify.me/" className="text-blue-600 hover:text-blue-800">
                Visit Our Printify Store
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
