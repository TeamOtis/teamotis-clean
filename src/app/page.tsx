import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Search, BarChart3, Target, Zap, Shield, Users } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <Badge variant="outline" className="text-sm">
              🚀 5 Day Sprint Framework
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              SEO Powerhouse Hub
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Optimize your teamotis.net website to rank #1 in Google for Poker t-shirts, Oracle Decks, and Benjamin Franklin content
            </p>
          </div>

          {/* Primary CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/preview">
              <Button size="lg" className="text-lg px-8 py-6">
                Preview Your Optimized Page
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/application">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                View Starter Kit
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="ghost" size="lg" className="text-lg px-8 py-6">
                Component Showcase
              </Button>
            </Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <Search className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle>SEO Optimization</CardTitle>
              </div>
              <CardDescription>
                Strategic content organization and keyword implementation for top Google rankings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Poker t-shirts content optimization</li>
                <li>• Oracle Decks SEO strategy</li>
                <li>• Benjamin Franklin content ranking</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle>Analytics & Tracking</CardTitle>
              </div>
              <CardDescription>
                Monitor performance and track ranking improvements across all focus areas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Keyword ranking monitoring</li>
                <li>• Traffic analysis dashboard</li>
                <li>• Performance metrics tracking</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  <Target className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle>Content Strategy</CardTitle>
              </div>
              <CardDescription>
                Maintain URL structure while optimizing content for maximum search visibility
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Preserve teamotis.net/general-8</li>
                <li>• Strategic content placement</li>
                <li>• Oracle deck information optimization</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Development Workflow */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-8">Development Workflow</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">Plan</h3>
              <p className="text-sm text-muted-foreground text-center">Strategic SEO planning</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">Build</h3>
              <p className="text-sm text-muted-foreground text-center">Secure implementation</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">Test</h3>
              <p className="text-sm text-muted-foreground text-center">User experience validation</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full">
                <ArrowRight className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">Deploy</h3>
              <p className="text-sm text-muted-foreground text-center">Production launch</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>Built with the 5 Day Sprint Framework</p>
            <p className="mt-2">
              <a 
                href="https://www.skool.com/5-day-sprint/" 
            target="_blank"
            rel="noopener noreferrer"
                className="hover:underline"
              >
                Get support and tutorials
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
