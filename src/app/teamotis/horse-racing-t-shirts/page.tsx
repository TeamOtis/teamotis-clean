import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ExternalLink, ArrowLeft, Filter, Heart } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Horse Racing T-Shirts - Premium Racing Apparel | TeamOtis.net",
  description: "Shop premium horse racing t-shirts featuring jockey designs, western themes, and racing terminology. Perfect for racing enthusiasts, horse owners, and western lifestyle lovers. High-quality materials, comfortable fit, durable printing.",
  keywords: "horse racing t-shirts, racing apparel, jockey designs, western clothing, racing enthusiasts, horse owners, western lifestyle, racing terminology, cowboy country",
  openGraph: {
    title: "Horse Racing T-Shirts - Premium Racing Apparel | TeamOtis.net",
    description: "Shop premium horse racing t-shirts featuring jockey designs, western themes, and racing terminology. Perfect for racing enthusiasts and western lifestyle lovers.",
    url: "https://teamotis.net/horse-racing-t-shirts",
    siteName: "TeamOtis.net",
    images: [
      {
        url: "https://teamotis.net/og-horse-racing-tshirts.jpg",
        width: 1200,
        height: 630,
        alt: "Horse Racing T-Shirts Collection - TeamOtis.net",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Horse Racing T-Shirts - Premium Racing Apparel | TeamOtis.net",
    description: "Shop premium horse racing t-shirts featuring jockey designs, western themes, and racing terminology.",
    images: ["https://teamotis.net/og-horse-racing-tshirts.jpg"],
  },
  alternates: {
    canonical: "https://teamotis.net/horse-racing-t-shirts",
  },
};

// Mock data - in production this would come from your API/database
const horseRacingProducts = [
  {
    id: "10527694",
    title: "Sunny Day Jockey and Horse Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/66773603b8373016a206a1de/18102/92547/sunny-day-jockey-and-horse-unisex-jersey-short-sleeve-tee_1725030708402.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/10527694/sunny-day-jockey-and-horse-unisex-jersey-short-sleeve-tee",
    category: "jockey-designs",
    slug: "sunny-day-jockey-and-horse-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "10496284",
    title: "Drip Jockey and Horse Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/6661d36057983da4a609ab38/18102/92547/drip-jockey-and-horse-unisex-jersey-short-sleeve-tee_1725050158604.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/10496284/drip-jockey-and-horse-unisex-jersey-short-sleeve-tee",
    category: "jockey-designs",
    slug: "drip-jockey-and-horse-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "8791206",
    title: "Jockey and Horse with Water Tower Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/6685bc29b3121b2965021e2b/61823/92547/jockey-and-horse-with-water-tower-unisex-jersey-short-sleeve-tee_1725751936818.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/8791206/jockey-and-horse-with-water-tower-unisex-jersey-short-sleeve-tee",
    category: "jockey-designs",
    slug: "jockey-and-horse-with-water-tower-unisex-jersey-short-sleeve-tee"
  }
];

const categories = [
  { id: "all", name: "All Products", count: 20 },
  { id: "team-otis-racing", name: "Team Otis Racing", count: 10 },
  { id: "racing-terms", name: "Racing Terms", count: 10 }
];

export default function HorseRacingTShirtsPage() {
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
              <Link href="/teamotis/poker-t-shirts" className="text-gray-600 hover:text-gray-900">
                Poker T-Shirts
              </Link>
              <Link href="/teamotis/horse-racing-t-shirts" className="text-blue-600 font-semibold">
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
          <Link href="/teamotis" className="flex items-center text-gray-600 hover:text-gray-900">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Horse Racing T-Shirts Collection
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stylish horse racing and western-themed clothing featuring 20 unique designs including Team Otis branded racing designs 
              and racing terminology. Perfect for racing fans, horse owners, and western lifestyle enthusiasts.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-4">
            <Filter className="h-5 w-5 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filter by:</span>
            {categories.map((category) => (
              <Badge
                key={category.id}
                variant={category.id === "all" ? "default" : "outline"}
                className={`cursor-pointer hover:bg-blue-50 ${category.count === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {category.name} ({category.count})
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {horseRacingProducts.map((product, index) => (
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
                    <div className="text-6xl mb-2">🐎</div>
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

        {/* Collection Overview */}
        <div className="mt-16 bg-blue-50 rounded-lg p-8 text-center">
          <Heart className="h-16 w-16 text-blue-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Complete Horse Racing Collection!</h2>
          <p className="text-lg text-gray-600 mb-6">
            Our horse racing collection features 20 unique designs including Team Otis branded racing designs 
            and comprehensive racing terminology for true racing enthusiasts.
          </p>
          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <div className="bg-white p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Team Otis Racing (10 designs)</h3>
              <p className="text-sm text-gray-600">Branded horse racing and western lifestyle designs</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Racing Terms (10 designs)</h3>
              <p className="text-sm text-gray-600">Track terminology and racing expressions</p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-16 prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Why Choose Our Horse Racing T-Shirts?
          </h2>
          
          <p className="text-gray-700 mb-4">
            Our horse racing and western-themed clothing celebrates the excitement of the track and cowboy culture. From racing terminology to western motifs, our designs capture the spirit of horse racing and country living.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Perfect for Racing Enthusiasts</h3>
          <p className="text-gray-700 mb-4">
            Whether you are a racing fan, horse owner, or just love the western lifestyle, our horse racing apparel lets you show your passion for the sport and culture.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Premium Quality Materials</h3>
          <p className="text-gray-700 mb-4">
            Made from high-quality materials, our t-shirts are comfortable, durable, and perfect for everyday wear. The high-quality printing ensures designs look great wash after wash, making them long-lasting additions to your wardrobe.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Jockey Designs Collection</h3>
          <p className="text-gray-700 mb-4">
            Our jockey and horse designs capture the excitement and elegance of horse racing. From sunny day racing scenes to dramatic jockey poses, these designs celebrate the skill and beauty of the sport.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Western Lifestyle</h3>
          <p className="text-gray-700 mb-4">
            Embrace the cowboy country lifestyle with our western-themed designs. Perfect for those who love the open range, horse ownership, and the timeless appeal of western culture.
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
            "@type": "CollectionPage",
            "name": "Horse Racing T-Shirts Collection",
            "description": "Premium horse racing and western-themed t-shirts featuring jockey designs and racing terminology",
            "url": "https://teamotis.net/horse-racing-t-shirts",
            "mainEntity": {
              "@type": "ItemList",
              "numberOfItems": horseRacingProducts.length,
              "itemListElement": horseRacingProducts.map((product, index) => ({
                "@type": "Product",
                "position": index + 1,
                "name": product.title,
                "description": `Premium quality horse racing t-shirt featuring ${product.title.toLowerCase()}`,
                "url": `https://teamotis.net/horse-racing-t-shirts/${product.slug}`,
                "image": product.image,
                "offers": {
                  "@type": "Offer",
                  "price": "24.00",
                  "priceCurrency": "USD",
                  "availability": "https://schema.org/InStock",
                  "url": product.url
                },
                "brand": {
                  "@type": "Brand",
                  "name": "TeamOtis"
                },
                "category": "Horse Racing T-Shirts"
              }))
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
                  "name": "Horse Racing T-Shirts",
                  "item": "https://teamotis.net/horse-racing-t-shirts"
                }
              ]
            }
          })
        }}
      />
    </div>
  );
}
