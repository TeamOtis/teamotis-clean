"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function PokerTShirtsPage() {
  const products = [
  {
    "id": "9461495",
    "title": "Pocket Bullets Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/66773603b8373016a206a1de/18102/92547/pocket-bullets-unisex-jersey-short-sleeve-tee_1725030708402.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/9461495/pocket-bullets-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "pocket-bullets-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "8912560",
    "title": "Pocket Rockets Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/6661d36057983da4a609ab38/18102/92547/pocket-rockets-unisex-jersey-short-sleeve-tee_1725050158604.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/8912560/pocket-rockets-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "pocket-rockets-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "8888920",
    "title": "Cowboy Country Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/6660da22c8ad6bc975097f8a/18462/92547/cowboy-country-unisex-jersey-short-sleeve-tee.jpg?camera_label=front&revision=1726629201300&s=400",
    "url": "https://team-otis.printify.me/product/8888920/cowboy-country-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "cowboy-country-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "8896254",
    "title": "Hey Beautiful Ladies! Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/6661058ec49eefbb410894cc/18094/92547/hey-beautiful-ladies-unisex-jersey-short-sleeve-tee_1725050249892.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/8896254/hey-beautiful-ladies-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "hey-beautiful-ladies-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "9872266",
    "title": "Pocket Jacks Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/6685bc29b3121b2965021e2b/61823/92547/pocket-jacks-unisex-jersey-short-sleeve-tee_1725751936818.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/9872266/pocket-jacks-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "pocket-jacks-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "8916571",
    "title": "Pocket Tens Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/6661f5dd23d1a326b001d83b/18446/92547/pocket-tens-unisex-jersey-short-sleeve-tee_1725050334769.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/8916571/pocket-tens-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "pocket-tens-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "9751345",
    "title": "Pocket Nines Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/66819153b59b3588aa09597a/18398/92547/pocket-nines-unisex-jersey-short-sleeve-tee_1724991838493.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/9751345/pocket-nines-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "pocket-nines-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "8911450",
    "title": "Pocket Snowmen Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/6661c8a7f2d2f5a6ee04ca1c/18054/92547/pocket-snowmen-unisex-jersey-short-sleeve-tee_1725050089410.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/8911450/pocket-snowmen-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "pocket-snowmen-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "9871574",
    "title": "Pocket Sevens Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/6685b728fdaa4d31dc067fec/18446/92547/pocket-sevens-unisex-jersey-short-sleeve-tee_1725751778497.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/9871574/pocket-sevens-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "pocket-sevens-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "8914551",
    "title": "Pocket Fives Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/6661e57906a87e297d03812b/18102/92547/pocket-fives-unisex-jersey-short-sleeve-tee_1725050189369.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/8914551/pocket-fives-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "pocket-fives-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "10145391",
    "title": "\"Good To Be\" King of Diamonds Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/668ff67ac4a7c041450df3c8/18510/92547/good-to-be-king-of-diamonds-unisex-jersey-short-sleeve-tee_1724989166431.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/10145391/good-to-be-king-of-diamonds-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "good-to-be-king-of-diamonds-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "10146307",
    "title": "\"I'm a Lover\" King of Hearts Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/668ffea56ce38dd9d80b203b/18126/92547/im-a-lover-king-of-hearts-unisex-jersey-short-sleeve-tee_1724988499546.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/10146307/im-a-lover-king-of-hearts-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "im-a-lover-king-of-hearts-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "10173566",
    "title": "Charging Jack of Spades Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/6690c3e538052969d60e0d39/18102/92547/charging-jack-of-spades-unisex-jersey-short-sleeve-tee_1724986903610.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/10173566/charging-jack-of-spades-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "charging-jack-of-spades-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "8830348",
    "title": "Bomb Pot Boss Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/665ea3d104aa7b930e039dda/18102/92547/bomb-pot-boss-unisex-jersey-short-sleeve-tee_1725049798812.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/8830348/bomb-pot-boss-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "bomb-pot-boss-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "8911750",
    "title": "Pocket Sailboats Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/6661cc4e69e02a30fe04178b/18446/92547/pocket-sailboats-unisex-jersey-short-sleeve-tee_1725050125837.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/8911750/pocket-sailboats-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "pocket-sailboats-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "8900585",
    "title": "Pocket Crabs Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/666129f9e72bf8050906be08/18054/92547/pocket-crabs-unisex-jersey-short-sleeve-tee_1725049917803.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/8900585/pocket-crabs-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "pocket-crabs-unisex-jersey-short-sleeve-tee"
  },
  {
    "id": "8902246",
    "title": "Pocket Ducks Unisex Jersey Short Sleeve Tee",
    "price": "$24.00",
    "image": "https://images-api.printify.com/mockup/666139e4b0ab2c61570f6313/18350/92547/pocket-ducks-unisex-jersey-short-sleeve-tee_1725049980402.jpg?camera_label=front&s=400",
    "url": "https://team-otis.printify.me/product/8902246/pocket-ducks-unisex-jersey-short-sleeve-tee",
    "productType": "t-shirts",
    "theme": "poker",
    "slug": "pocket-ducks-unisex-jersey-short-sleeve-tee"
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
              Poker T-Shirts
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
            Why Choose Our Poker T-Shirts?
          </h2>
          
          <p className="text-gray-700 mb-4">
            Our poker-themed apparel is designed for serious players and card game enthusiasts. Each design represents different aspects of poker, from pocket cards to face cards and poker terminology. Whether you are playing in a home game, casino, or online tournament, our poker t-shirts let you show your love for the game.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Premium Quality Materials</h3>
          <p className="text-gray-700 mb-4">
            Made from high-quality materials, our mugs are comfortable, durable, and perfect for everyday wear. The high-quality printing ensures designs look great wash after wash, making them long-lasting additions to your wardrobe.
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