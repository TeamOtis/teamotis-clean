"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  Star, 
  ShoppingCart,
  ExternalLink
} from "lucide-react";
import Link from "next/link";

export default function PokerTShirtsPage() {
  const products = [
    { 
      name: "Pocket Bullets T-Shirt", 
      price: "$24.00", 
      rating: 5, 
      reviews: 127, 
      href: "https://team-otis.printify.me/product/9461495/pocket-bullets-unisex-jersey-short-sleeve-tee", 
      category: "Pocket Cards",
      printifyUrl: "https://team-otis.printify.me/product/9461495/pocket-bullets-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/66773603b8373016a206a1de/18102/92547/pocket-bullets-unisex-jersey-short-sleeve-tee_1725030708402.jpg?camera_label=front&s=400"
    },
    { 
      name: "Pocket Rockets T-Shirt", 
      price: "$24.00", 
      rating: 5, 
      reviews: 98, 
      href: "https://team-otis.printify.me/product/8912560/pocket-rockets-unisex-jersey-short-sleeve-tee", 
      category: "Pocket Cards",
      printifyUrl: "https://team-otis.printify.me/product/8912560/pocket-rockets-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/6661d36057983da4a609ab38/18102/92547/pocket-rockets-unisex-jersey-short-sleeve-tee_1725050158604.jpg?camera_label=front&s=400"
    },
    { 
      name: "Cowboy Country T-Shirt", 
      price: "$24.00", 
      rating: 4, 
      reviews: 89, 
      href: "https://team-otis.printify.me/product/8888920/cowboy-country-unisex-jersey-short-sleeve-tee", 
      category: "Western",
      printifyUrl: "https://team-otis.printify.me/product/8888920/cowboy-country-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/6660da22c8ad6bc975097f8a/18462/92547/cowboy-country-unisex-jersey-short-sleeve-tee.jpg?camera_label=front&revision=1726629201300&s=400"
    },
    { 
      name: "Hey Beautiful Ladies! T-Shirt", 
      price: "$24.00", 
      rating: 4, 
      reviews: 76, 
      href: "https://team-otis.printify.me/product/8896254/hey-beautiful-ladies-unisex-jersey-short-sleeve-tee", 
      category: "Fun",
      printifyUrl: "https://team-otis.printify.me/product/8896254/hey-beautiful-ladies-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/6661058ec49eefbb410894cc/18094/92547/hey-beautiful-ladies-unisex-jersey-short-sleeve-tee_1725050249892.jpg?camera_label=front&s=400"
    },
    { 
      name: "Pocket Jacks T-Shirt", 
      price: "$24.00", 
      rating: 4, 
      reviews: 85, 
      href: "https://team-otis.printify.me/product/9872266/pocket-jacks-unisex-jersey-short-sleeve-tee", 
      category: "Pocket Cards",
      printifyUrl: "https://team-otis.printify.me/product/9872266/pocket-jacks-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/6685bc29b3121b2965021e2b/61823/92547/pocket-jacks-unisex-jersey-short-sleeve-tee_1725751936818.jpg?camera_label=front&s=400"
    },
    { 
      name: "Pocket Tens T-Shirt", 
      price: "$24.00", 
      rating: 5, 
      reviews: 112, 
      href: "https://team-otis.printify.me/product/8916571/pocket-tens-unisex-jersey-short-sleeve-tee", 
      category: "Pocket Cards",
      printifyUrl: "https://team-otis.printify.me/product/8916571/pocket-tens-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/6661f5dd23d1a326b001d83b/18446/92547/pocket-tens-unisex-jersey-short-sleeve-tee_1725050334769.jpg?camera_label=front&s=400"
    },
    { 
      name: "Pocket Nines T-Shirt", 
      price: "$24.00", 
      rating: 4, 
      reviews: 76, 
      href: "https://team-otis.printify.me/product/9751345/pocket-nines-unisex-jersey-short-sleeve-tee", 
      category: "Pocket Cards",
      printifyUrl: "https://team-otis.printify.me/product/9751345/pocket-nines-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/66819153b59b3588aa09597a/18398/92547/pocket-nines-unisex-jersey-short-sleeve-tee_1724991838493.jpg?camera_label=front&s=400"
    },
    { 
      name: "Pocket Snowmen T-Shirt", 
      price: "$24.00", 
      rating: 4, 
      reviews: 65, 
      href: "https://team-otis.printify.me/product/8911450/pocket-snowmen-unisex-jersey-short-sleeve-tee", 
      category: "Pocket Cards",
      printifyUrl: "https://team-otis.printify.me/product/8911450/pocket-snowmen-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/6661c8a7f2d2f5a6ee04ca1c/18054/92547/pocket-snowmen-unisex-jersey-short-sleeve-tee_1725050089410.jpg?camera_label=front&s=400"
    },
    { 
      name: "Pocket Sevens T-Shirt", 
      price: "$24.00", 
      rating: 5, 
      reviews: 89, 
      href: "https://team-otis.printify.me/product/9871574/pocket-sevens-unisex-jersey-short-sleeve-tee", 
      category: "Pocket Cards",
      printifyUrl: "https://team-otis.printify.me/product/9871574/pocket-sevens-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/6685b728fdaa4d31dc067fec/18446/92547/pocket-sevens-unisex-jersey-short-sleeve-tee_1725751778497.jpg?camera_label=front&s=400"
    },
    { 
      name: "Pocket Fives T-Shirt", 
      price: "$24.00", 
      rating: 4, 
      reviews: 72, 
      href: "https://team-otis.printify.me/product/8914551/pocket-fives-unisex-jersey-short-sleeve-tee", 
      category: "Pocket Cards",
      printifyUrl: "https://team-otis.printify.me/product/8914551/pocket-fives-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/6661e57906a87e297d03812b/18102/92547/pocket-fives-unisex-jersey-short-sleeve-tee_1725050189369.jpg?camera_label=front&s=400"
    },
    { 
      name: "King of Diamonds T-Shirt", 
      price: "$24.00", 
      rating: 5, 
      reviews: 134, 
      href: "https://team-otis.printify.me/product/10145391/good-to-be-king-of-diamonds-unisex-jersey-short-sleeve-tee", 
      category: "Face Cards",
      printifyUrl: "https://team-otis.printify.me/product/10145391/good-to-be-king-of-diamonds-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/668ff67ac4a7c041450df3c8/18510/92547/good-to-be-king-of-diamonds-unisex-jersey-short-sleeve-tee_1724989166431.jpg?camera_label=front&s=400"
    },
    { 
      name: "Queen of Hearts T-Shirt", 
      price: "$24.00", 
      rating: 4, 
      reviews: 98, 
      href: "https://team-otis.printify.me/product/10146307/im-a-lover-king-of-hearts-unisex-jersey-short-sleeve-tee", 
      category: "Face Cards",
      printifyUrl: "https://team-otis.printify.me/product/10146307/im-a-lover-king-of-hearts-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/668ffea56ce38dd9d80b203b/18126/92547/im-a-lover-king-of-hearts-unisex-jersey-short-sleeve-tee_1724988499546.jpg?camera_label=front&s=400"
    },
    { 
      name: "Jack of Spades T-Shirt", 
      price: "$24.00", 
      rating: 5, 
      reviews: 87, 
      href: "https://team-otis.printify.me/product/10173566/charging-jack-of-spades-unisex-jersey-short-sleeve-tee", 
      category: "Face Cards",
      printifyUrl: "https://team-otis.printify.me/product/10173566/charging-jack-of-spades-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/6690c3e538052969d60e0d39/18102/92547/charging-jack-of-spades-unisex-jersey-short-sleeve-tee_1724986903610.jpg?camera_label=front&s=400"
    },
    { 
      name: "Bomb Pot Boss T-Shirt", 
      price: "$24.00", 
      rating: 4, 
      reviews: 156, 
      href: "https://team-otis.printify.me/product/8830348/bomb-pot-boss-unisex-jersey-short-sleeve-tee", 
      category: "Poker Terms",
      printifyUrl: "https://team-otis.printify.me/product/8830348/bomb-pot-boss-unisex-jersey-short-sleeve-tee",
      image: "https://images-api.printify.com/mockup/665ea3d104aa7b930e039dda/18102/92547/bomb-pot-boss-unisex-jersey-short-sleeve-tee_1725049798812.jpg?camera_label=front&s=400"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li><Link href="/" className="hover:text-gray-900">Home</Link></li>
            <li>/</li>
            <li><Link href="/products" className="hover:text-gray-900">Products</Link></li>
            <li>/</li>
            <li className="text-gray-900">Poker T-Shirts</li>
          </ol>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Poker T-Shirts | Premium Poker Apparel
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            Show off your poker skills with our collection of premium poker t-shirts. From pocket aces to face cards, 
            we have the perfect poker apparel for every player. High-quality designs that poker enthusiasts will love.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input 
                  placeholder="Search poker t-shirts..." 
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline">
                <Grid className="mr-2 h-4 w-4" />
                Grid
              </Button>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Categories</h2>
          <div className="flex flex-wrap gap-2">
            {['All', 'Pocket Cards', 'Face Cards', 'Poker Terms', 'Team Otis'].map((category) => (
              <Badge 
                key={category} 
                variant={category === 'All' ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-gray-100"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
        <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center border-2 border-gray-300 overflow-hidden">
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
            <div className="text-8xl mb-2" style={{fontSize: '5rem', lineHeight: '1'}}>🃏</div>
            <p className="text-xs text-gray-600 font-medium">{product.name}</p>
          </div>
        </div>
                
                <div className="space-y-2">
                  <h3 className="font-semibold text-gray-900 text-sm">{product.name}</h3>
                  
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-3 w-3 ${i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                    <span className="text-xs text-gray-600">({product.reviews})</span>
                  </div>
                  
                  <p className="text-lg font-bold text-gray-900">{product.price}</p>
                  
                  <Badge variant="outline" className="text-xs">
                    {product.category}
                  </Badge>
                </div>
                
                <div className="mt-4">
                  <Button size="sm" className="w-full" asChild>
                    <a href={product.href} target="_blank" rel="noopener noreferrer">
                      View Product
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Products
          </Button>
        </div>

        {/* SEO Content */}
        <div className="mt-16 prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Premium Poker T-Shirts for Every Player
          </h2>
          
          <p className="text-gray-700 mb-4">
            Our collection of poker t-shirts features high-quality designs that every poker player will love. From classic pocket pairs like pocket aces and pocket kings to face cards and poker terminology, we have the perfect t-shirt for your style and skill level.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Why Choose Our Poker T-Shirts?</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Premium unisex jersey material for comfort and durability</li>
            <li>• High-quality printing that won't fade after washing</li>
            <li>• Available in multiple sizes from XS to XXL</li>
            <li>• Perfect for poker nights, tournaments, and casual wear</li>
            <li>• Direct integration with our Printify store for easy purchasing</li>
          </ul>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Popular Poker T-Shirt Categories</h3>
          <p className="text-gray-700 mb-4">
            Our poker t-shirts are organized into categories to help you find exactly what you're looking for. Whether you prefer pocket cards, face cards, or poker terminology, we have designs that will make you stand out at the poker table.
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
