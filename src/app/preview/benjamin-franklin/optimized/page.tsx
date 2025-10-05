"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink, ShoppingCart, BookOpen, Download, Star, Users, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function OptimizedBenjaminFranklinPage() {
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
              <a href="#" className="text-gray-900 hover:text-gray-600">Keystone Horses Oracle Deck</a>
              <a href="#" className="text-gray-900 hover:text-gray-600 font-semibold">Benjamin Franklin 365</a>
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
              <span className="text-sm text-blue-700">This is how your Benjamin Franklin 365 page will look after optimization</span>
            </div>
            <Link href="/preview/benjamin-franklin">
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
            Benjamin Franklin 365: Daily Wisdom for Modern Success | Life Hacking Book
          </h1>
          <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
            Transform your life with Benjamin Franklin's proven methods adapted for modern success. 365 daily practices for productivity, wealth, health, and relationships. Available on Amazon in Kindle, paperback, and hardcover.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              <BookOpen className="mr-2 h-5 w-5" />
              Purchase Benjamin Franklin 365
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
              A Year of Actionable Habits, Skills & Tools from America's Original Life Hacker
            </h2>
            
            <p className="text-gray-700 mb-6">
              What if the habits of one man—born in 1706, the son of a candle maker—could transform your modern life of smartphones, side hustles, and social media? Benjamin Franklin wasn't just a Founding Father. He was a millionaire (in today's terms), inventor, writer, diplomat, and America's original life hacker. His secret? A relentless commitment to METHOD over luck. Each morning he asked, "What good shall I do this day?" Each evening, "What good have I done today?"
            </p>

            <p className="text-gray-700 mb-6">
              This book brings Franklin's timeless methods into the 21st century—one day at a time. Whether you want sharper focus, stronger finances, deeper relationships, or a legacy that lasts, Franklin's proven methods, rebuilt for today, will give you the edge. This isn't a history lesson. It's a daily action plan. Each page hands you one concrete step: rise earlier, reflect nightly, question every purchase, master your time, invest in learning, nurture your network, and more.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg border">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">365 Daily Practices</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Rooted in Franklin's philosophy and adapted for modern success</li>
                  <li>• Practical tools for building habits in productivity, wealth, health</li>
                  <li>• Step-by-step systems for time mastery and virtue tracking</li>
                  <li>• Quick wins you can apply instantly—no fluff, no filler</li>
                  <li>• Small daily shifts compound into massive transformation</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-lg border">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Modern Success Areas</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Productivity mastery and time management</li>
                  <li>• Wealth building and financial optimization</li>
                  <li>• Health optimization and wellness</li>
                  <li>• Learning acceleration and skill development</li>
                  <li>• Relationship strengthening and networking</li>
                  <li>• Legacy building and contribution focus</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Purchase Options */}
          <div className="bg-blue-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Available Formats</h3>
            <p className="text-gray-700 mb-4">
              Choose your preferred format to start your Benjamin Franklin 365 journey. All versions include the complete 365 daily practices and month-by-month roadmap.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg border text-center">
                <BookOpen className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <h4 className="font-semibold text-gray-900 mb-2">Kindle Version</h4>
                <p className="text-sm text-gray-600 mb-3">Digital format for easy access</p>
                <Button size="sm" variant="outline" asChild>
                  <a href="https://amazon.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Purchase Kindle
                  </a>
                </Button>
              </div>
              
              <div className="bg-white p-4 rounded-lg border text-center">
                <BookOpen className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <h4 className="font-semibold text-gray-900 mb-2">Paperback Version</h4>
                <p className="text-sm text-gray-600 mb-3">Physical book for note-taking</p>
                <Button size="sm" variant="outline" asChild>
                  <a href="https://amazon.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Purchase Paperback
                  </a>
                </Button>
              </div>
              
              <div className="bg-white p-4 rounded-lg border text-center">
                <BookOpen className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                <h4 className="font-semibold text-gray-900 mb-2">Hardcover Version</h4>
                <p className="text-sm text-gray-600 mb-3">Premium edition for collectors</p>
                <Button size="sm" variant="outline" asChild>
                  <a href="https://amazon.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Purchase Hardcover
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Month-by-Month Roadmap */}
          <div className="bg-green-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Month-by-Month Roadmap</h3>
            <p className="text-gray-700 mb-4">
              Follow Franklin's proven methods with our structured 12-month approach to modern success:
            </p>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">January</Badge>
                  <span className="text-sm">Foundation Building</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">February</Badge>
                  <span className="text-sm">System Creation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">March</Badge>
                  <span className="text-sm">Wealth Building</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">April</Badge>
                  <span className="text-sm">Health Optimization</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">May</Badge>
                  <span className="text-sm">Productivity Mastery</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">June</Badge>
                  <span className="text-sm">Learning Acceleration</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">July</Badge>
                  <span className="text-sm">Relationship Strengthening</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">August</Badge>
                  <span className="text-sm">Building Credibility</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">September</Badge>
                  <span className="text-sm">Innovation Practice</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">October</Badge>
                  <span className="text-sm">Contribution Focus</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">November</Badge>
                  <span className="text-sm">Gratitude Cultivation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">December</Badge>
                  <span className="text-sm">Legacy Building</span>
                </div>
              </div>
            </div>
          </div>

          {/* T-Shirts and Merchandise */}
          <div className="bg-purple-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Benjamin Franklin 365 Merchandise</h3>
            <p className="text-gray-700 mb-4">
              Show your commitment to Franklin's methods with our exclusive Benjamin Franklin 365 inspired t-shirts and merchandise. Available in our Printify Pop-Up Store.
            </p>
            
            <Button variant="outline" asChild>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Visit Printify Pop-Up Store
              </a>
            </Button>
          </div>

          {/* Key Benefits */}
          <div className="bg-orange-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">What You'll Discover Inside</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                <h4 className="font-semibold text-gray-900 mb-2">Productivity</h4>
                <p className="text-sm text-gray-600">Sharper focus and time mastery</p>
              </div>
              
              <div className="text-center">
                <Star className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                <h4 className="font-semibold text-gray-900 mb-2">Wealth</h4>
                <p className="text-sm text-gray-600">Stronger finances and investment</p>
              </div>
              
              <div className="text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                <h4 className="font-semibold text-gray-900 mb-2">Relationships</h4>
                <p className="text-sm text-gray-600">Deeper connections and networking</p>
              </div>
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

