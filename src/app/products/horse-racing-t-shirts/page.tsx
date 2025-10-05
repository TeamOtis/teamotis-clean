"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function HorseRacingTShirtsPage() {
  const products = [
  {
    "id": "10527694",
    "title": "Sunny Day Jockey and Horse Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/669d5fdc54dc2dccf4059e47/18054/92547/sunny-day-jockey-and-horse-unisex-jersey-short-sleeve-tee.jpg?camera_label=front&revision=1724965378293&s=400",
    "url": "https://team-otis.printify.me/product/10527694/sunny-day-jockey-and-horse-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "horse-racing",
    "slug": "sunny-day-jockey-and-horse-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "10496284",
    "title": "Drip Jockey and Horse Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/669c34580271a7f5610087c8/18526/92547/drip-jockey-and-horse-unisex-jersey-short-sleeve-tee.jpg?camera_label=front&revision=1724968628619&s=400",
    "url": "https://team-otis.printify.me/product/10496284/drip-jockey-and-horse-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "horse-racing",
    "slug": "drip-jockey-and-horse-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "8791206",
    "title": "Jockey and Horse with Water Tower Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/665d2bd2f6def5a6bc0919ea/18054/92547/jockey-and-horse-with-water-tower-unisex-jersey-short-sleeve-tee.jpg?camera_label=front&revision=1725039567851&s=400",
    "url": "https://team-otis.printify.me/product/8791206/jockey-and-horse-with-water-tower-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "horse-racing",
    "slug": "jockey-and-horse-with-water-tower-unisex-jersey-short-sleeve-tee"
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
              Horse Racing T-Shirts
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stylish horse racing and western-themed clothing. Show your love for the track with our cowboy country and racing-inspired designs.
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
                  />
                  <div className="text-center hidden">
                    <div className="text-8xl mb-2" style={{fontSize: '5rem', lineHeight: '1'}}>🐎</div>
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
            Why Choose Our Horse Racing T-Shirts?
          </h2>
          
          <p className="text-gray-700 mb-4">
            Our horse racing and western-themed clothing celebrates the excitement of the track and cowboy culture. From racing terminology to western motifs, our designs capture the spirit of horse racing and country living.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Premium Quality Materials</h3>
          <p className="text-gray-700 mb-4">
            Made from high-quality materials, our mugs are comfortable, durable, and perfect for everyday wear. The high-quality printing ensures designs look great wash after wash, making them long-lasting additions to your wardrobe.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Perfect for Racing Enthusiasts</h3>
          <p className="text-gray-700 mb-4">
            Whether you are a racing fan, horse owner, or just love the western lifestyle, our horse racing apparel lets you show your passion for the sport and culture.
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