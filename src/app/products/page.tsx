"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function ProductsPage() {
  const categories = [
    {
      name: "Poker T-Shirts",
      description: "Premium poker-themed t-shirts featuring pocket cards, face cards, and poker terminology",
      href: "/products/poker-t-shirts",
      productCount: 17,
      image: "https://images-api.printify.com/mockup/66773603b8373016a206a1de/18102/92547/pocket-bullets-unisex-jersey-short-sleeve-tee_1725030708402.jpg?camera_label=front&s=400",
      theme: "poker"
    },
    {
      name: "Horse Racing T-Shirts", 
      description: "Stylish horse racing and jockey-themed t-shirts for racing enthusiasts",
      href: "/products/horse-racing-t-shirts",
      productCount: 3,
      image: "https://images-api.printify.com/mockup/669d5fdc54dc2dccf4059e47/18054/92547/sunny-day-jockey-and-horse-unisex-jersey-short-sleeve-tee.jpg?camera_label=front&revision=1724965378293&s=400",
      theme: "horse-racing"
    },
    {
      name: "Poker Hoodies",
      description: "Comfortable poker-themed hoodies perfect for casual wear",
      href: "/products/poker-hoodies", 
      productCount: 1,
      image: "https://images-api.printify.com/mockup/673d1359d8f4fd28ff0c8600/42213/98424/battling-king-of-spades-unisex-heavy-blend-hooded-sweatshirt.jpg?camera_label=front&revision=1732056355540&s=400",
      theme: "poker"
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Team Otis Products
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our premium collection of poker and horse racing themed apparel. 
              From t-shirts to hoodies, we have something for every enthusiast.
            </p>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                    <img 
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <div className="text-center hidden">
                      <div className="text-6xl mb-2">{category.theme === 'poker' ? '🃏' : '🐎'}</div>
                      <p className="text-xs text-gray-600 font-medium">{category.name}</p>
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{category.name.replace(/([a-z])([A-Z])/g, '$1 $2')}</h2>
                  <Badge variant={category.theme === 'poker' ? 'default' : 'secondary'} className="mb-4">
                    {category.productCount} Products
                  </Badge>
                </div>
                
                <p className="text-gray-600 mb-6 text-center">
                  {category.description}
                </p>
                
                <div className="space-y-3">
                  <Button className="w-full" asChild>
                    <Link href={category.href}>
                      View Products
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  
                  <Button variant="outline" className="w-full" asChild>
                    <a href="https://team-otis.printify.me/" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Visit Printify Store
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Products */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Featured Products
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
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
                    <div className="text-6xl mb-2">🃏</div>
                    <p className="text-xs text-gray-600 font-medium">Pocket Bullets T-Shirt</p>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Pocket Bullets T-Shirt</h3>
                <p className="text-gray-600 mb-4">The strongest starting hand in poker</p>
                <Button asChild>
                  <Link href="/products/poker-t-shirts/pocket-bullets-unisex-jersey-short-sleeve-tee">
                    View Product
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                  <img 
                    src="https://images-api.printify.com/mockup/6661d36057983da4a609ab38/18102/92547/pocket-rockets-unisex-jersey-short-sleeve-tee_1725050158604.jpg?camera_label=front&s=400"
                    alt="Pocket Rockets T-Shirt"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <div className="text-center hidden">
                    <div className="text-6xl mb-2">🚀</div>
                    <p className="text-xs text-gray-600 font-medium">Pocket Rockets T-Shirt</p>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Pocket Rockets T-Shirt</h3>
                <p className="text-gray-600 mb-4">The legendary pocket aces</p>
                <Button asChild>
                  <Link href="/products/poker-t-shirts/pocket-rockets-unisex-jersey-short-sleeve-tee">
                    View Product
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                  <img 
                    src="https://images-api.printify.com/mockup/669d5fdc54dc2dccf4059e47/18054/92547/sunny-day-jockey-and-horse-unisex-jersey-short-sleeve-tee.jpg?camera_label=front&revision=1724965378293&s=400"
                    alt="Sunny Day Jockey and Horse T-Shirt"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <div className="text-center hidden">
                    <div className="text-6xl mb-2">🐎</div>
                    <p className="text-xs text-gray-600 font-medium">Sunny Day Jockey and Horse T-Shirt</p>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Sunny Day Jockey and Horse T-Shirt</h3>
                <p className="text-gray-600 mb-4">Perfect for horse racing enthusiasts</p>
                <Button asChild>
                  <Link href="/products/horse-racing-t-shirts/sunny-day-jockey-and-horse-unisex-jersey-short-sleeve-tee">
                    View Product
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-16 prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            About Team Otis Products
          </h2>
          
          <p className="text-gray-700 mb-4">
            Team Otis offers a premium collection of poker and horse racing themed apparel designed for 
            enthusiasts who want to show their passion for their favorite games and sports. Our products 
            feature high-quality designs, comfortable materials, and professional printing that lasts.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Poker Collection</h3>
          <p className="text-gray-700 mb-4">
            Our poker collection includes t-shirts and hoodies featuring pocket cards, face cards, and 
            poker terminology. Perfect for poker players, card game enthusiasts, and anyone who loves 
            the strategy and excitement of poker.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Horse Racing Collection</h3>
          <p className="text-gray-700 mb-4">
            Our horse racing collection celebrates the excitement of the track and western culture. 
            From racing terminology to cowboy motifs, our designs capture the spirit of horse racing 
            and country living.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Guarantee</h3>
          <p className="text-gray-700 mb-4">
            All our products are made from premium materials and feature high-quality printing that 
            won't fade or crack. We're committed to providing you with comfortable, durable apparel 
            that you'll love wearing for years to come.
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
