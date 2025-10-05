"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function PokerHoodiesPage() {
  const products = [
  {
    "id": "15522117",
    "title": "Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt",
    "price": "$32.00",
    "image": "https://images-api.printify.com/mockup/673d1359d8f4fd28ff0c8600/42213/98424/battling-king-of-spades-unisex-heavy-blend-hooded-sweatshirt.jpg?camera_label=front&revision=1732056355540&s=400",
    "url": "https://team-otis.printify.me/product/15522117/battling-king-of-spades-unisex-heavy-blend-hooded-sweatshirt",
    "productType": "hoodies",
    "theme": "poker",
    "slug": "battling-king-of-spades-unisex-heavy-blend-hooded-sweatshirt"
  }
];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              TEAM OTIS
            </Link>
            <div className="flex space-x-4">
              <Link href="/products" className="text-gray-600 hover:text-gray-900">
                All Products
              </Link>
              <Link href="https://team-otis.printify.me/" className="text-blue-600 hover:text-blue-800">
                Printify Store
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Poker Hoodies
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Premium quality poker-themed apparel featuring pocket cards, face cards, and poker terminology. Perfect for poker players and card game enthusiasts.
            </p>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <div className="text-center hidden">
                    <div className="text-8xl mb-2" style={{fontSize: '5rem', lineHeight: '1'}}>🃏</div>
                    <p className="text-xs text-gray-600 font-medium">{product.title}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">{product.title}</h3>
                  <Badge variant="secondary" className="text-xs">
                    {product.price}
                  </Badge>
                </div>
                
                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">(127 reviews)</span>
                </div>
                
                <div className="mt-4">
                  <Button size="sm" className="w-full" asChild>
                    <a href={product.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Product
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* SEO Content */}
        <div className="mt-16 prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Why Choose Our Poker Hoodies?
          </h2>
          
          <p className="text-gray-700 mb-4">
            Our poker-themed apparel is designed for serious players and card game enthusiasts. Each design represents different aspects of poker, from pocket cards to face cards and poker terminology. Whether you are playing in a home game, casino, or online tournament, our poker t-shirts let you show your love for the game.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Premium Quality Materials</h3>
          <p className="text-gray-700 mb-4">
            Made from high-quality materials, our hoodies are comfortable, durable, and perfect for everyday wear. The high-quality printing ensures designs look great wash after wash, making them long-lasting additions to your wardrobe.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Perfect for Poker Players</h3>
          <p className="text-gray-700 mb-4">
            Whether you are a casual player or tournament professional, our poker t-shirts are the perfect way to express your passion for the game. The designs are bold enough to make a statement but subtle enough for everyday wear.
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