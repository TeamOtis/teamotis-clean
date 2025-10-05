import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ExternalLink, ArrowLeft, Filter, Search } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Poker T-Shirts - Premium Poker Apparel | TeamOtis.net",
  description: "Shop premium poker t-shirts featuring pocket pairs, face cards, and poker terminology. Perfect for poker players, card game enthusiasts, and tournament participants. High-quality materials, comfortable fit, durable printing.",
  keywords: "poker t-shirts, poker apparel, pocket pairs, face cards, poker terms, poker players, card game clothing, poker tournament shirts, poker merchandise",
  openGraph: {
    title: "Poker T-Shirts - Premium Poker Apparel | TeamOtis.net",
    description: "Shop premium poker t-shirts featuring pocket pairs, face cards, and poker terminology. Perfect for poker players and card game enthusiasts.",
    url: "https://teamotis.net/poker-t-shirts",
    siteName: "TeamOtis.net",
    images: [
      {
        url: "https://teamotis.net/og-poker-tshirts.jpg",
        width: 1200,
        height: 630,
        alt: "Poker T-Shirts Collection - TeamOtis.net",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Poker T-Shirts - Premium Poker Apparel | TeamOtis.net",
    description: "Shop premium poker t-shirts featuring pocket pairs, face cards, and poker terminology.",
    images: ["https://teamotis.net/og-poker-tshirts.jpg"],
  },
  alternates: {
    canonical: "https://teamotis.net/poker-t-shirts",
  },
};

// Mock data - in production this would come from your API/database
const pokerProducts = [
  {
    id: "9461495",
    title: "Pocket Bullets Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/66773603b8373016a206a1de/18102/92547/pocket-bullets-unisex-jersey-short-sleeve-tee_1725030708402.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/9461495/pocket-bullets-unisex-jersey-short-sleeve-tee",
    category: "pocket-pairs",
    slug: "pocket-bullets-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "8912560",
    title: "Pocket Rockets Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/6661d36057983da4a609ab38/18102/92547/pocket-rockets-unisex-jersey-short-sleeve-tee_1725050158604.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/8912560/pocket-rockets-unisex-jersey-short-sleeve-tee",
    category: "pocket-pairs",
    slug: "pocket-rockets-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "9872266",
    title: "Pocket Jacks Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/6685bc29b3121b2965021e2b/61823/92547/pocket-jacks-unisex-jersey-short-sleeve-tee_1725751936818.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/9872266/pocket-jacks-unisex-jersey-short-sleeve-tee",
    category: "pocket-pairs",
    slug: "pocket-jacks-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "8916571",
    title: "Pocket Tens Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/6661f5dd23d1a326b001d83b/18446/92547/pocket-tens-unisex-jersey-short-sleeve-tee_1725050334769.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/8916571/pocket-tens-unisex-jersey-short-sleeve-tee",
    category: "pocket-pairs",
    slug: "pocket-tens-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "9751345",
    title: "Pocket Nines Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/66819153b59b3588aa09597a/18398/92547/pocket-nines-unisex-jersey-short-sleeve-tee_1724991838493.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/9751345/pocket-nines-unisex-jersey-short-sleeve-tee",
    category: "pocket-pairs",
    slug: "pocket-nines-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "9871574",
    title: "Pocket Sevens Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/6685b728fdaa4d31dc067fec/18446/92547/pocket-sevens-unisex-jersey-short-sleeve-tee_1725751778497.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/9871574/pocket-sevens-unisex-jersey-short-sleeve-tee",
    category: "pocket-pairs",
    slug: "pocket-sevens-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "8914551",
    title: "Pocket Fives Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/6661e57906a87e297d03812b/18102/92547/pocket-fives-unisex-jersey-short-sleeve-tee_1725050189369.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/8914551/pocket-fives-unisex-jersey-short-sleeve-tee",
    category: "pocket-pairs",
    slug: "pocket-fives-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "8911450",
    title: "Pocket Snowmen Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/6661c8a7f2d2f5a6ee04ca1c/18054/92547/pocket-snowmen-unisex-jersey-short-sleeve-tee_1725050089410.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/8911450/pocket-snowmen-unisex-jersey-short-sleeve-tee",
    category: "pocket-pairs",
    slug: "pocket-snowmen-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "8911750",
    title: "Pocket Sailboats Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/6661cc4e69e02a30fe04178b/18446/92547/pocket-sailboats-unisex-jersey-short-sleeve-tee_1725050125837.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/8911750/pocket-sailboats-unisex-jersey-short-sleeve-tee",
    category: "pocket-pairs",
    slug: "pocket-sailboats-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "8900585",
    title: "Pocket Crabs Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/666129f9e72bf8050906be08/18054/92547/pocket-crabs-unisex-jersey-short-sleeve-tee_1725049917803.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/8900585/pocket-crabs-unisex-jersey-short-sleeve-tee",
    category: "pocket-pairs",
    slug: "pocket-crabs-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "8902246",
    title: "Pocket Ducks Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/666139e4b0ab2c61570f6313/18350/92547/pocket-ducks-unisex-jersey-short-sleeve-tee_1725049980402.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/8902246/pocket-ducks-unisex-jersey-short-sleeve-tee",
    category: "pocket-pairs",
    slug: "pocket-ducks-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "10145391",
    title: "Good To Be King of Diamonds Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/668ff67ac4a7c041450df3c8/18510/92547/good-to-be-king-of-diamonds-unisex-jersey-short-sleeve-tee_1724989166431.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/10145391/good-to-be-king-of-diamonds-unisex-jersey-short-sleeve-tee",
    category: "face-cards",
    slug: "good-to-be-king-of-diamonds-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "10146307",
    title: "I'm a Lover King of Hearts Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/668ffea56ce38dd9d80b203b/18126/92547/im-a-lover-king-of-hearts-unisex-jersey-short-sleeve-tee_1724988499546.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/10146307/im-a-lover-king-of-hearts-unisex-jersey-short-sleeve-tee",
    category: "face-cards",
    slug: "im-a-lover-king-of-hearts-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "10173566",
    title: "Charging Jack of Spades Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/6690c3e538052969d60e0d39/18102/92547/charging-jack-of-spades-unisex-jersey-short-sleeve-tee_1724986903610.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/10173566/charging-jack-of-spades-unisex-jersey-short-sleeve-tee",
    category: "face-cards",
    slug: "charging-jack-of-spades-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "8830348",
    title: "Bomb Pot Boss Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/665ea3d104aa7b930e039dda/18102/92547/bomb-pot-boss-unisex-jersey-short-sleeve-tee_1725049798812.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/8830348/bomb-pot-boss-unisex-jersey-short-sleeve-tee",
    category: "poker-terms",
    slug: "bomb-pot-boss-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "8888920",
    title: "Cowboy Country Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/6660da22c8ad6bc975097f8a/18462/92547/cowboy-country-unisex-jersey-short-sleeve-tee.jpg?camera_label=front&revision=1726629201300&s=400",
    url: "https://team-otis.printify.me/product/8888920/cowboy-country-unisex-jersey-short-sleeve-tee",
    category: "poker-terms",
    slug: "cowboy-country-unisex-jersey-short-sleeve-tee"
  },
  {
    id: "8896254",
    title: "Hey Beautiful Ladies! Unisex Jersey Short Sleeve Tee",
    price: "$24.00",
    image: "https://images-api.printify.com/mockup/6661058ec49eefbb410894cc/18094/92547/hey-beautiful-ladies-unisex-jersey-short-sleeve-tee_1725050249892.jpg?camera_label=front&s=400",
    url: "https://team-otis.printify.me/product/8896254/hey-beautiful-ladies-unisex-jersey-short-sleeve-tee",
    category: "poker-terms",
    slug: "hey-beautiful-ladies-unisex-jersey-short-sleeve-tee"
  }
];

const categories = [
  { id: "all", name: "All Products", count: 88 },
  { id: "pocket-pairs", name: "Pocket Pairs", count: 14 },
  { id: "big-card-combos", name: "Big Card Combos", count: 3 },
  { id: "face-cards", name: "Face Cards", count: 20 },
  { id: "poker-terms", name: "Poker Terms", count: 36 },
  { id: "team-otis-poker", name: "Team Otis Poker", count: 5 }
];

export default function PokerTShirtsPage() {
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
              Poker T-Shirts Collection
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Premium quality poker-themed apparel featuring 88 unique designs including pocket pairs, big card combos, 
              face cards, poker terminology, and Team Otis branded designs. Perfect for poker players, card game enthusiasts, and tournament participants.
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
                className="cursor-pointer hover:bg-blue-50"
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
          {pokerProducts.map((product, index) => (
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
                    <div className="text-6xl mb-2">🃏</div>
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
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Perfect for Poker Players</h3>
          <p className="text-gray-700 mb-4">
            Whether you are a casual player or tournament professional, our poker t-shirts are the perfect way to express your passion for the game. The designs are bold enough to make a statement but subtle enough for everyday wear.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Premium Quality Materials</h3>
          <p className="text-gray-700 mb-4">
            Made from high-quality materials, our t-shirts are comfortable, durable, and perfect for everyday wear. The high-quality printing ensures designs look great wash after wash, making them long-lasting additions to your wardrobe.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Pocket Pairs Collection</h3>
          <p className="text-gray-700 mb-4">
            Show off your favorite pocket pairs with our collection of pocket card t-shirts. From Pocket Aces (Pocket Rockets) to Pocket Deuces (Pocket Ducks), each design celebrates the excitement of starting with a strong hand.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Face Cards & Poker Terms</h3>
          <p className="text-gray-700 mb-4">
            Our face card designs and poker terminology shirts let you express your poker knowledge and style. Whether you're representing the "Good To Be" King of Diamonds or showing off your "Bomb Pot Boss" skills, these designs are perfect for any poker enthusiast.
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
            "name": "Poker T-Shirts Collection",
            "description": "Premium poker-themed t-shirts featuring pocket pairs, face cards, and poker terminology",
            "url": "https://teamotis.net/poker-t-shirts",
            "mainEntity": {
              "@type": "ItemList",
              "numberOfItems": pokerProducts.length,
              "itemListElement": pokerProducts.map((product, index) => ({
                "@type": "Product",
                "position": index + 1,
                "name": product.title,
                "description": `Premium quality poker t-shirt featuring ${product.title.toLowerCase()}`,
                "url": `https://teamotis.net/poker-t-shirts/${product.slug}`,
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
                "category": "Poker T-Shirts"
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
                  "name": "Poker T-Shirts",
                  "item": "https://teamotis.net/poker-t-shirts"
                }
              ]
            }
          })
        }}
      />
    </div>
  );
}
