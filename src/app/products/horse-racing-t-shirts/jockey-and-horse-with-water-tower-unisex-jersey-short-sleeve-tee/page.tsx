"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ExternalLink, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function jockeyandhorsewithwatertowerunisexjerseyshortsleeveteePage() {
  const product = {
  "id": "8791206",
  "title": "Jockey and Horse with Water Tower Unisex Jersey Short Sleeve Tee",
  "price": "$24.00",
  "image": "https://images-api.printify.com/mockup/665d2bd2f6def5a6bc0919ea/18054/92547/jockey-and-horse-with-water-tower-unisex-jersey-short-sleeve-tee.jpg?camera_label=front&revision=1725039567851&s=400",
  "url": "https://team-otis.printify.me/product/8791206/jockey-and-horse-with-water-tower-unisex-jersey-short-sleeve-tee",
  "productType": "t-shirts",
  "theme": "horse-racing",
  "slug": "jockey-and-horse-with-water-tower-unisex-jersey-short-sleeve-tee"
};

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

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/products" className="flex items-center text-gray-600 hover:text-gray-900">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
        </div>
      </div>

      {/* Product Details */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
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
              <div className="text-8xl mb-4">🃏</div>
              <p className="text-gray-600">{product.title}</p>
              <p className="text-sm text-gray-500">Premium Quality Design</p>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-gray-600 ml-2">(127 reviews)</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{product.price}</p>
            </div>

            <div>
              <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                <a href={product.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  View Product on Printify
                </a>
              </Button>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Product Details</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Premium quality materials</li>
                <li>• Comfortable fit</li>
                <li>• High-quality printing</li>
                <li>• Machine washable</li>
                <li>• Available in multiple sizes</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {/* This would be populated with related products */}
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-16 prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            About This Product
          </h2>
          
          <p className="text-gray-700 mb-4">
            {product.title} is a premium quality {product.productType === 't-shirts' ? 't-shirt' : product.productType === 'hoodies' ? 'hoodie' : product.productType === 'sweatshirts' ? 'sweatshirt' : 'mug'} designed for {product.theme === 'poker' ? 'poker players and card game enthusiasts' : 'horse racing fans and western enthusiasts'}. Made from high-quality materials, this product is comfortable, durable, and perfect for everyday wear.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Perfect for {product.theme === 'poker' ? 'Poker Players' : 'Racing Enthusiasts'}</h3>
          <p className="text-gray-700 mb-4">
            {product.theme === 'poker' 
              ? 'Whether you are playing in a home game, casino, or online poker tournament, this product is the perfect way to show your love for the game. The design is bold enough to make a statement but subtle enough for everyday wear.'
              : 'Whether you are a racing fan, horse owner, or just love the western lifestyle, this product lets you show your passion for the sport and culture.'
            }
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">High-Quality Materials</h3>
          <p className="text-gray-700 mb-4">
            Made from premium materials, this {product.productType === 't-shirts' ? 't-shirt' : product.productType === 'hoodies' ? 'hoodie' : product.productType === 'sweatshirts' ? 'sweatshirt' : 'mug'} is comfortable, durable, and perfect for any occasion. The high-quality printing ensures the design will look great wash after wash, making it a long-lasting addition to your wardrobe.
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