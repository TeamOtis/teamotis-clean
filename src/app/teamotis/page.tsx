import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Shirt, Heart, Star, ExternalLink, Search, Zap } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Poker T-Shirts & Horse Racing Apparel | TeamOtis.net Premium Store",
  description: "Shop 108+ premium poker t-shirts & horse racing apparel. Pocket pairs, poker terms, jockey designs. California-based, fast shipping, durable printing. Perfect for poker players & racing fans!",
  keywords: "poker t-shirts, horse racing apparel, pocket pairs, poker terms, jockey designs, western clothing, poker players, racing enthusiasts, premium quality, California poker apparel, racing t-shirts online, poker merchandise, card game clothing",
  openGraph: {
    title: "TeamOtis.net - Premium Poker & Horse Racing T-Shirts",
    description: "Premium quality poker and horse racing apparel with high-quality materials and comfortable fit.",
    url: "https://teamotis.net",
    siteName: "TeamOtis.net",
    images: [
      {
        url: "https://teamotis.net/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TeamOtis.net - Premium Poker & Horse Racing T-Shirts",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TeamOtis.net - Premium Poker & Horse Racing T-Shirts",
    description: "Premium quality poker and horse racing apparel with high-quality materials and comfortable fit.",
    images: ["https://teamotis.net/og-image.jpg"],
  },
  alternates: {
    canonical: "https://teamotis.net",
  },
};

export default function TeamOtisHome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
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

      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <Badge variant="outline" className="text-sm mb-4">
              🏆 Premium Quality Apparel
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Premium Poker T-Shirts & Horse Racing Apparel
              <span className="text-blue-600 block">108+ Unique Designs | California-Based</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Shop 108+ premium poker t-shirts featuring pocket pairs, poker terms, and card designs. Plus horse racing apparel with jockey and western themes. California-based company with fast shipping, durable printing, and comfortable fit. Perfect for poker players, card game enthusiasts, and racing fans nationwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/teamotis/poker-t-shirts">
                <Button size="lg" className="text-lg px-8 py-6">
                  <Shirt className="mr-2 h-6 w-6" />
                  Shop Poker T-Shirts
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/teamotis/horse-racing-t-shirts">
                <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                  <Heart className="mr-2 h-6 w-6" />
                  Shop Horse Racing T-Shirts
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-lg text-gray-600">Find the perfect t-shirt for your style and interests</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Poker T-Shirts Category */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Shirt className="mr-3 h-8 w-8 text-red-600" />
                  Poker T-Shirts
                </CardTitle>
                <CardDescription className="text-lg">
                  Premium poker-themed apparel for players and card game enthusiasts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center">
                      <Star className="mr-2 h-4 w-4 text-yellow-500" />
                      <span>88 Designs</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="mr-2 h-4 w-4 text-yellow-500" />
                      <span>Pocket Pairs</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="mr-2 h-4 w-4 text-yellow-500" />
                      <span>Face Cards</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="mr-2 h-4 w-4 text-yellow-500" />
                      <span>Poker Terms</span>
                    </div>
                  </div>
                  <Link href="/teamotis/poker-t-shirts">
                    <Button className="w-full">
                      Shop Poker T-Shirts
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Horse Racing T-Shirts Category */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Heart className="mr-3 h-8 w-8 text-blue-600" />
                  Horse Racing T-Shirts
                </CardTitle>
                <CardDescription className="text-lg">
                  Stylish racing and western-themed clothing for track enthusiasts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center">
                      <Star className="mr-2 h-4 w-4 text-yellow-500" />
                      <span>20 Designs</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="mr-2 h-4 w-4 text-yellow-500" />
                      <span>Team Otis Racing</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="mr-2 h-4 w-4 text-yellow-500" />
                      <span>Racing Terms</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="mr-2 h-4 w-4 text-yellow-500" />
                      <span>Premium Quality</span>
                    </div>
                  </div>
                  <Link href="/teamotis/horse-racing-t-shirts">
                    <Button className="w-full">
                      Shop Horse Racing T-Shirts
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose TeamOtis?</h2>
            <p className="text-lg text-gray-600">Premium quality and attention to detail in every product</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Materials</h3>
              <p className="text-gray-600">High-quality fabrics and comfortable fit for everyday wear</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Durable Printing</h3>
              <p className="text-gray-600">High-quality printing that looks great wash after wash</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <ExternalLink className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Direct from Printify</h3>
              <p className="text-gray-600">Professional printing and fulfillment through our trusted partner</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section for Featured Snippets */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions About Our Poker & Racing T-Shirts
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need to know about our premium apparel
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  What makes TeamOtis poker t-shirts different?
                </h3>
                <p className="text-gray-600">
                  Our poker t-shirts feature authentic card designs, poker terminology, and premium materials. 
                  We offer 88+ unique designs including pocket pairs, face cards, and poker terms, 
                  all printed with durable, high-quality techniques perfect for poker players and card game enthusiasts.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Do you ship horse racing t-shirts nationwide?
                </h3>
                <p className="text-gray-600">
                  Yes! We're a California-based company that ships our premium horse racing apparel 
                  and jockey-themed t-shirts nationwide. Our 20+ racing designs feature western themes, 
                  racing terminology, and durable printing that lasts wash after wash.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  What sizes are available for poker t-shirts?
                </h3>
                <p className="text-gray-600">
                  All our poker t-shirts are available in unisex sizing from Small to 3XL. 
                  Our premium materials provide a comfortable fit for all body types, 
                  making them perfect for poker nights, casino visits, or casual wear.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  How long does shipping take for racing apparel?
                </h3>
                <p className="text-gray-600">
                  Most orders ship within 2-3 business days from our California facility. 
                  We partner with Printify for professional printing and fulfillment, 
                  ensuring fast, reliable delivery of your horse racing and poker t-shirts nationwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Popular Poker & Racing T-Shirts
            </h2>
            <p className="text-lg text-gray-600">
              Browse our best-selling designs
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold mb-2">Pocket Aces T-Shirt</h3>
                <p className="text-sm text-gray-600 mb-4">Premium poker t-shirt featuring the classic pocket aces design</p>
                <Link href="/teamotis/poker-t-shirts/pocket-aces-unisex-jersey-short-sleeve-tee/" className="text-blue-600 hover:text-blue-800">
                  View Design →
                </Link>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold mb-2">Jockey Racing T-Shirt</h3>
                <p className="text-sm text-gray-600 mb-4">Stylish horse racing apparel with jockey and western themes</p>
                <Link href="/teamotis/horse-racing-t-shirts/jockey-unisex-jersey-short-sleeve-tee/" className="text-blue-600 hover:text-blue-800">
                  View Design →
                </Link>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold mb-2">Poker Terms T-Shirt</h3>
                <p className="text-sm text-gray-600 mb-4">Classic poker terminology designs for card game enthusiasts</p>
                <Link href="/teamotis/poker-t-shirts/bomb-pot-boss-unisex-jersey-short-sleeve-tee/" className="text-blue-600 hover:text-blue-800">
                  View Design →
                </Link>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold mb-2">Team Otis Racing</h3>
                <p className="text-sm text-gray-600 mb-4">Premium branded racing apparel for Team Otis fans</p>
                <Link href="/teamotis/horse-racing-t-shirts/team-otis-racing-logo-unisex-jersey-short-sleeve-tee/" className="text-blue-600 hover:text-blue-800">
                  View Design →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Show Your Style?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Browse our collection of premium poker and horse racing t-shirts. 
            Find the perfect design that matches your passion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/teamotis/poker-t-shirts">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Shop Poker Collection
              </Button>
            </Link>
            <Link href="/teamotis/horse-racing-t-shirts">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-blue-600">
                Shop Racing Collection
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">TEAM OTIS</h3>
              <p className="text-gray-400 mb-4">
                Premium poker and horse racing apparel for enthusiasts who demand quality.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/teamotis/poker-t-shirts" className="hover:text-white">Poker T-Shirts</Link></li>
                <li><Link href="/teamotis/horse-racing-t-shirts" className="hover:text-white">Horse Racing T-Shirts</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="mailto:teamotis1313@gmail.com" className="hover:text-white">Contact Us</a></li>
                <li><a href="https://team-otis.printify.me/" className="hover:text-white" target="_blank">Printify Store</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Location</h4>
              <p className="text-gray-400">
                California, USA<br />
                teamotis1313@gmail.com
              </p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 TeamOtis.net. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "TeamOtis.net",
            "url": "https://teamotis.net",
            "description": "Premium poker and horse racing themed t-shirts and apparel",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://teamotis.net/search?q={search_term_string}",
              "query-input": "required name=search_term_string"
            },
            "publisher": {
              "@type": "Organization",
              "name": "TeamOtis",
              "url": "https://teamotis.net",
              "logo": "https://teamotis.net/logo.png",
              "description": "Premium poker t-shirts and horse racing apparel with 108+ unique designs",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "California",
                "addressCountry": "US"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "email": "teamotis1313@gmail.com",
                "contactType": "Customer Service"
              },
              "sameAs": [
                "https://team-otis.printify.me/"
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Poker and Horse Racing Apparel",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Product",
                      "name": "Poker T-Shirts",
                      "description": "Premium poker-themed t-shirts featuring pocket pairs, poker terms, and card designs"
                    }
                  },
                  {
                    "@type": "Offer", 
                    "itemOffered": {
                      "@type": "Product",
                      "name": "Horse Racing T-Shirts",
                      "description": "Stylish racing and western-themed t-shirts for racing enthusiasts"
                    }
                  }
                ]
              }
            }
          })
        }}
      />
    </div>
  );
}
