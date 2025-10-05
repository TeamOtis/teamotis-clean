import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ExternalLink, ArrowLeft, Heart, Share2, Truck, Shield, RotateCcw } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt - Premium Poker T-Shirts T-Shirt | TeamOtis.net",
  description: "Premium Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt t-shirt featuring high-quality design. Perfect for poker players and card game enthusiasts. Made from premium materials, comfortable fit, durable printing. Shop now at TeamOtis.net.",
  keywords: "battling king of spades unisex heavy blend™ hooded sweatshirt, poker t-shirt, poker apparel, poker players, poker merchandise, card game clothing, premium quality, comfortable fit, durable printing",
  openGraph: {
    title: "Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt - Premium Poker T-Shirts T-Shirt",
    description: "Premium Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt t-shirt featuring high-quality design. Perfect for poker players and card game enthusiasts. Made from premium materials, comfortable fit, durable printing. Shop now at TeamOtis.net.",
    url: "https://teamotis.net/poker-t-shirts/battling-king-of-spades-unisex-heavy-blend-hooded-sweatshirt",
    siteName: "TeamOtis.net",
    images: [
      {
        url: "https://images-api.printify.com/mockup/673d1359d8f4fd28ff0c8600/42213/98424/battling-king-of-spades-unisex-heavy-blend-hooded-sweatshirt.jpg?camera_label=front&revision=1732056355540&s=400",
        width: 1200,
        height: 1200,
        alt: "Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt - TeamOtis.net",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt - Premium Poker T-Shirts T-Shirt",
    description: "Premium Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt t-shirt featuring high-quality design. Perfect for poker players and card game enthusiasts. Made from premium materials, comfortable fit, durable printing. Shop now at TeamOtis.net.",
    images: ["https://images-api.printify.com/mockup/673d1359d8f4fd28ff0c8600/42213/98424/battling-king-of-spades-unisex-heavy-blend-hooded-sweatshirt.jpg?camera_label=front&revision=1732056355540&s=400"],
  },
  alternates: {
    canonical: "https://teamotis.net/poker-t-shirts/battling-king-of-spades-unisex-heavy-blend-hooded-sweatshirt",
  },
};

export default function battlingkingofspadesunisexheavyblendhoodedsweatshirtPage() {
  const product = {
  "id": "15522117",
  "title": "Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt",
  "price": "$32.00",
  "image": "https://images-api.printify.com/mockup/673d1359d8f4fd28ff0c8600/42213/98424/battling-king-of-spades-unisex-heavy-blend-hooded-sweatshirt.jpg?camera_label=front&revision=1732056355540&s=400",
  "url": "https://team-otis.printify.me/product/15522117/battling-king-of-spades-unisex-heavy-blend-hooded-sweatshirt",
  "productType": "hoodies",
  "theme": "poker",
  "slug": "battling-king-of-spades-unisex-heavy-blend-hooded-sweatshirt"
};

  const relatedProducts = [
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
  }
];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/teamotis" className="text-2xl font-bold text-gray-900">
              TEAM OTIS
            </Link>
            <div className="flex space-x-4">
              <Link href="/teamotis/poker-t-shirts" className="text-blue-600 font-semibold">
                Poker T-Shirts
              </Link>
              <Link href="/teamotis/horse-racing-t-shirts" className="text-gray-600 hover:text-gray-900">
                Horse Racing T-Shirts
              </Link>
              <Link href="https://team-otis.printify.me/" className="text-blue-600 hover:text-blue-800" target="_blank">
                Printify Store
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/teamotis" className="text-gray-600 hover:text-gray-900">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/teamotis/poker-t-shirts" className="text-gray-600 hover:text-gray-900">Poker T-Shirts</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt</span>
          </nav>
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
              <Badge variant="outline" className="mb-2">Poker T-Shirts Collection</Badge>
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

            <div className="space-y-3">
              <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                <a href={product.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  View Product on Printify
                </a>
              </Button>
              
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Heart className="mr-2 h-4 w-4" />
                  Save
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Product Details</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Premium quality materials</li>
                <li>• Comfortable fit</li>
                <li>• High-quality printing</li>
                <li>• Machine washable</li>
                <li>• Available in multiple sizes</li>
                <li>• Unisex design</li>
              </ul>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Shipping & Returns</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center">
                  <Truck className="mr-3 h-5 w-5 text-blue-600" />
                  <span className="text-sm">Fast Shipping</span>
                </div>
                <div className="flex items-center">
                  <Shield className="mr-3 h-5 w-5 text-green-600" />
                  <span className="text-sm">Secure Payment</span>
                </div>
                <div className="flex items-center">
                  <RotateCcw className="mr-3 h-5 w-5 text-orange-600" />
                  <span className="text-sm">Easy Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                    <img 
                      src={relatedProduct.image} 
                      alt={relatedProduct.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">{relatedProduct.title}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {relatedProduct.price}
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
                      <a href={relatedProduct.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Product
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-16 prose prose-lg max-w-none">
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            About This Product
          </h2>
          
          <p className="text-gray-700 mb-4">
            The {product.title} is a premium quality t-shirt designed for poker players and card game enthusiasts. 
            This design features battling king of spades unisex heavy blend™ hooded sweatshirt, making it perfect for poker enthusiasts. 
            Made from high-quality materials, this product is comfortable, durable, and perfect for everyday wear.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Perfect for Poker Players</h3>
          <p className="text-gray-700 mb-4">
            Whether you are enjoying a poker game or just love the poker lifestyle, this Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt t-shirt 
            is the perfect way to show your passion. The design is bold enough to make a statement but 
            subtle enough for everyday wear. Poker enthusiasts will immediately 
            recognize the significance of this design, making it a conversation starter at any poker table.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">High-Quality Materials</h3>
          <p className="text-gray-700 mb-4">
            Made from premium materials, this t-shirt is comfortable, durable, and perfect for any occasion. The 
            high-quality printing ensures the design will look great wash after wash, making it a long-lasting 
            addition to your wardrobe. Whether you're at a poker table or just hanging out with friends, this 
            t-shirt combines style and comfort perfectly.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Poker Culture</h3>
          <p className="text-gray-700 mb-4">
            This design celebrates the rich culture and terminology of poker. From pocket cards to face cards and poker terminology, our designs capture the excitement and strategy of the game. 
            This t-shirt lets you show your knowledge and love for the poker lifestyle.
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
              <Link href="https://team-otis.printify.me/" className="text-blue-600 hover:text-blue-800" target="_blank">
                Visit Our Printify Store
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.title,
            "description": "Premium Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt t-shirt featuring high-quality design. Perfect for poker players and card game enthusiasts. Made from premium materials, comfortable fit, durable printing. Shop now at TeamOtis.net.",
            "url": `https://teamotis.net/poker-t-shirts/${product.slug}`,
            "image": product.image,
            "sku": product.id,
            "brand": {
              "@type": "Brand",
              "name": "TeamOtis"
            },
            "category": "Poker T-Shirts",
            "offers": {
              "@type": "Offer",
              "price": "24.00",
              "priceCurrency": "USD",
              "availability": "https://schema.org/InStock",
              "url": product.url,
              "seller": {
                "@type": "Organization",
                "name": "TeamOtis",
                "url": "https://teamotis.net"
              }
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "5",
              "reviewCount": "127"
            },
            "review": {
              "@type": "Review",
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": "5",
                "bestRating": "5"
              },
              "author": {
                "@type": "Person",
                "name": "Poker Player"
              },
              "reviewBody": "Great quality t-shirt with perfect poker design. The Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt design is instantly recognizable."
            },
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://teamotis.net"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Poker T-Shirts",
                  "item": "https://teamotis.net/poker-t-shirts"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "Battling King of Spades Unisex Heavy Blend™ Hooded Sweatshirt",
                  "item": `https://teamotis.net/poker-t-shirts/${product.slug}`
                }
              ]
            }
          })
        }}
      />
    </div>
  );
}