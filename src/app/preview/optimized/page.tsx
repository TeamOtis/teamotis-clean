"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink, ShoppingCart, BookOpen, Download } from "lucide-react";
import Link from "next/link";

export default function OptimizedPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">TEAM OTIS</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-900 hover:text-gray-600">Home</a>
              <a href="#" className="text-gray-900 hover:text-gray-600">Blog</a>
              <a href="#" className="text-gray-900 hover:text-gray-600">Printify Pop-Up Store</a>
              <a href="#" className="text-gray-900 hover:text-gray-600 font-semibold">Keystone Horses Oracle Deck</a>
              <a href="#" className="text-gray-900 hover:text-gray-600">Benjamin Franklin 365</a>
              <a href="#" className="text-gray-900 hover:text-gray-600">More</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SEO Preview Banner */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge className="bg-blue-600">SEO Optimized Preview</Badge>
              <span className="text-sm text-blue-700">This is how your page will look after optimization</span>
            </div>
            <Link href="/preview">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Preview
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero Section - Optimized */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Keystone Horses Oracle Deck | 64-Card Spiritual Guidance Set
          </h1>
          <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
            Discover the Keystone Horses Oracle Deck - a powerful 64-card spiritual guidance set featuring surreal horse imagery. Perfect for intuitive readings, self-discovery, and spiritual growth. Available on Amazon with guidebook.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              <ShoppingCart className="mr-2 h-5 w-5" />
              Purchase Keystone Horses Oracle Deck
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="https://amazon.com" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-5 w-5" />
                Available on Amazon
              </a>
            </Button>
          </div>
        </div>

        {/* Main Content - Optimized */}
        <div className="prose prose-lg max-w-none mb-12">
          <div className="bg-gray-50 p-8 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              The Keystone Horses Oracle Deck: Your Spiritual Journey Companion
            </h2>
            
            <p className="text-gray-700 mb-6">
              The Keystone Horses Oracle Deck is a comprehensive 64-card spiritual guidance set designed for intuitive readings and personal growth. Each card features powerful, surreal horse imagery that connects to specific archetypes and spiritual energies. This oracle deck serves as a mirror for the soul, offering symbolic guidance that awakens intuition, reveals hidden truths, and supports your journey of self-discovery.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg border">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">64-Card Oracle Deck Features</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Horse breeds with unique spiritual meanings</li>
                  <li>• Mythological and folkloric horse archetypes</li>
                  <li>• Historical steeds with powerful symbolism</li>
                  <li>• Distinctive equine color patterns and meanings</li>
                  <li>• Comprehensive guidebook for each card</li>
                  <li>• Perfect for beginners and experienced readers</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-lg border">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Spiritual Benefits</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Awakens intuition and spiritual awareness</li>
                  <li>• Provides guidance for life decisions</li>
                  <li>• Supports emotional healing and growth</li>
                  <li>• Enhances meditation and reflection</li>
                  <li>• Connects you with horse spirit energy</li>
                  <li>• Perfect for daily spiritual practice</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Local Purchase Option */}
          <div className="bg-green-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Local Purchase Available</h3>
            <p className="text-gray-700 mb-4">
              If you live in the San Francisco Bay area, visit Creative Healing Center & Crystal Boutique in Livermore to purchase your Keystone Horses Oracle Deck in person. Experience the cards before you buy and get personalized guidance from our spiritual advisors.
            </p>
            <Button variant="outline">
              <ExternalLink className="mr-2 h-4 w-4" />
              Visit Creative Healing Center
            </Button>
          </div>

          {/* Digital Guidebook */}
          <div className="bg-purple-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Digital Guidebook & Random Generator</h3>
            <p className="text-gray-700 mb-4">
              The Keystone Horses Oracle Deck Guidebook is available for instant viewing in our PDF viewer below. Use our Random Generator to choose a Keystone Horses card for daily guidance - no physical deck required. This allows you to consult the oracle deck even when traveling or exploring before purchasing.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button>
                <BookOpen className="mr-2 h-4 w-4" />
                View Guidebook PDF
              </Button>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Random Card Generator
              </Button>
            </div>
          </div>

          {/* Amazon Products */}
          <div className="bg-orange-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Complete Keystone Horses Collection</h3>
            <p className="text-gray-700 mb-4">
              Expand your spiritual journey with our complete Keystone Horses collection, now available on Amazon:
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg border text-center">
                <h4 className="font-semibold text-gray-900 mb-2">Oracle Deck Guidebook</h4>
                <p className="text-sm text-gray-600 mb-3">Kindle & Paperback versions</p>
                <Button size="sm" variant="outline" asChild>
                  <a href="https://amazon.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View on Amazon
                  </a>
                </Button>
              </div>
              
              <div className="bg-white p-4 rounded-lg border text-center">
                <h4 className="font-semibold text-gray-900 mb-2">Coloring Book</h4>
                <p className="text-sm text-gray-600 mb-3">Perfect for all ages</p>
                <Button size="sm" variant="outline" asChild>
                  <a href="https://amazon.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View on Amazon
                  </a>
                </Button>
              </div>
              
              <div className="bg-white p-4 rounded-lg border text-center">
                <h4 className="font-semibold text-gray-900 mb-2">T-Shirts & Merchandise</h4>
                <p className="text-sm text-gray-600 mb-3">Your favorite horse designs</p>
                <Button size="sm" variant="outline">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Printify Store
                </Button>
              </div>
            </div>
          </div>

          {/* Sample Images */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-500">Keystone Horses Coloring Book Cover</span>
              </div>
              <p className="text-sm text-gray-600">Coloring Book Cover</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-500">Coloring Keystone Back</span>
              </div>
              <p className="text-sm text-gray-600">Coloring Page Sample</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-500">Coloring Keystone March Malaen</span>
              </div>
              <p className="text-sm text-gray-600">March Malaen Design</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-200 pt-8 mt-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">TEAM OTIS</h2>
            <p className="text-gray-600 mb-2">teamotis1313@gmail.com</p>
            <p className="text-gray-600">California, USA</p>
          </div>
        </footer>
      </main>
    </div>
  );
}

