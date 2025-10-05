"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  Eye, 
  Search, 
  BarChart3, 
  Zap,
  CheckCircle,
  AlertTriangle,
  ExternalLink,
  Monitor,
  Smartphone,
  Globe
} from "lucide-react";
import Link from "next/link";

export default function Preview() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold">SEO Preview</h1>
                <p className="text-sm text-muted-foreground">teamotis.net/general-8 Optimization Preview</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                <Eye className="mr-1 h-3 w-3" />
                Preview Mode
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-12">
          <div className="space-y-4">
            <Badge variant="outline" className="text-sm">
              🔍 SEO Optimization Preview
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              See Your Optimized Page
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Preview exactly how your Keystone Horses Oracle Deck page will look and perform after SEO optimization
            </p>
          </div>
        </div>

        {/* Preview Tabs */}
        <Tabs defaultValue="before-after" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="before-after">Before/After</TabsTrigger>
            <TabsTrigger value="seo-changes">SEO Changes</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="mobile">Mobile View</TabsTrigger>
          </TabsList>

          {/* Before/After Tab */}
          <TabsContent value="before-after" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Current Version */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-600" />
                    Current Version
                  </CardTitle>
                  <CardDescription>
                    Your live page as it appears now
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive">SEO Issues</Badge>
                          <span className="text-sm text-muted-foreground">Score: 45/100</span>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                            Keystone Horses Oracle Deck
                          </h3>
                          <p className="text-slate-600 dark:text-slate-400">
                            The Keystone Horses Oracle Deck is a 64-card set with each card featuring a powerful, surreal image linked to a specific archetype through horses...
                          </p>
                          
                          <div className="mt-4 space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-red-600">❌</span>
                              <span className="text-xs">Missing meta description</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-red-600">❌</span>
                              <span className="text-xs">Poor keyword density</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-red-600">❌</span>
                              <span className="text-xs">No structured data</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-red-600">❌</span>
                              <span className="text-xs">Slow loading (3.2s)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full" asChild>
                      <a href="https://www.teamotis.net/general-8" target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Live Page
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Optimized Version */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    Optimized Version
                  </CardTitle>
                  <CardDescription>
                    Your page after SEO optimization
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg border border-green-200 dark:border-green-800">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-600">SEO Optimized</Badge>
                          <span className="text-sm text-muted-foreground">Score: 92/100</span>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                            Keystone Horses Oracle Deck | 64-Card Spiritual Guidance Set
                          </h3>
                          <p className="text-slate-600 dark:text-slate-400">
                            Discover the Keystone Horses Oracle Deck - a powerful 64-card spiritual guidance set featuring surreal horse imagery. Perfect for intuitive readings, self-discovery, and spiritual growth. Available on Amazon with guidebook.
                          </p>
                          
                          <div className="mt-4 space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-green-600">✅</span>
                              <span className="text-xs">Optimized meta description</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-green-600">✅</span>
                              <span className="text-xs">Perfect keyword density</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-green-600">✅</span>
                              <span className="text-xs">Rich structured data</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-green-600">✅</span>
                              <span className="text-xs">Fast loading (1.1s)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full">
                      <Eye className="mr-2 h-4 w-4" />
                      Preview Optimized Page
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* SEO Changes Tab */}
          <TabsContent value="seo-changes" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Technical SEO Improvements</CardTitle>
                  <CardDescription>
                    Behind-the-scenes optimizations that won't change appearance
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {[
                      { 
                        title: "Meta Tags", 
                        current: "Missing", 
                        optimized: "Complete", 
                        impact: "High" 
                      },
                      { 
                        title: "Structured Data", 
                        current: "None", 
                        optimized: "Rich Snippets", 
                        impact: "High" 
                      },
                      { 
                        title: "Heading Structure", 
                        current: "Poor", 
                        optimized: "H1-H6 Hierarchy", 
                        impact: "Medium" 
                      },
                      { 
                        title: "Alt Text", 
                        current: "Missing", 
                        optimized: "Descriptive", 
                        impact: "Medium" 
                      },
                      { 
                        title: "Internal Links", 
                        current: "Minimal", 
                        optimized: "Strategic", 
                        impact: "Medium" 
                      }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{item.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.current} → {item.optimized}
                          </p>
                        </div>
                        <Badge variant={item.impact === 'High' ? 'default' : 'secondary'}>
                          {item.impact}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Content Optimizations</CardTitle>
                  <CardDescription>
                    Subtle content improvements for better search visibility
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {[
                      { 
                        keyword: "oracle deck", 
                        current: "2 mentions", 
                        optimized: "8 mentions", 
                        density: "1.2% → 3.1%" 
                      },
                      { 
                        keyword: "Keystone Horses", 
                        current: "3 mentions", 
                        optimized: "12 mentions", 
                        density: "0.8% → 2.8%" 
                      },
                      { 
                        keyword: "spiritual guidance", 
                        current: "0 mentions", 
                        optimized: "6 mentions", 
                        density: "0% → 2.1%" 
                      },
                      { 
                        keyword: "64-card set", 
                        current: "1 mention", 
                        optimized: "4 mentions", 
                        density: "0.3% → 1.4%" 
                      }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">"{item.keyword}"</p>
                          <p className="text-sm text-muted-foreground">
                            {item.current} → {item.optimized}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Density: {item.density}
                          </p>
                        </div>
                        <Badge variant="outline">
                          Optimized
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Page Speed
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold text-green-600">1.1s</div>
                    <div className="text-sm text-muted-foreground">Load Time</div>
                    <div className="text-xs text-green-600">↓ 65% faster</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Current</span>
                      <span>3.2s</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Optimized</span>
                      <span>1.1s</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Core Web Vitals
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">LCP</span>
                      <Badge className="bg-green-600">Good</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">FID</span>
                      <Badge className="bg-green-600">Good</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">CLS</span>
                      <Badge className="bg-green-600">Good</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="h-5 w-5" />
                    SEO Score
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold text-green-600">92/100</div>
                    <div className="text-sm text-muted-foreground">Overall Score</div>
                    <div className="text-xs text-green-600">↑ +47 points</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Current</span>
                      <span>45/100</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Optimized</span>
                      <span>92/100</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Mobile Tab */}
          <TabsContent value="mobile" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Smartphone className="h-5 w-5" />
                    Mobile Experience
                  </CardTitle>
                  <CardDescription>
                    How your page will look on mobile devices
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Mobile-Friendly</span>
                          <Badge className="bg-green-600">Yes</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Touch Targets</span>
                          <Badge className="bg-green-600">Optimized</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Text Size</span>
                          <Badge className="bg-green-600">Readable</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Viewport</span>
                          <Badge className="bg-green-600">Responsive</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <Button variant="outline" className="w-full">
                        <Smartphone className="mr-2 h-4 w-4" />
                        Preview Mobile View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Monitor className="h-5 w-5" />
                    Desktop Experience
                  </CardTitle>
                  <CardDescription>
                    Enhanced desktop viewing experience
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Layout</span>
                          <Badge className="bg-green-600">Optimized</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Navigation</span>
                          <Badge className="bg-green-600">Improved</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Images</span>
                          <Badge className="bg-green-600">Compressed</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Fonts</span>
                          <Badge className="bg-green-600">Optimized</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <Button variant="outline" className="w-full">
                        <Monitor className="mr-2 h-4 w-4" />
                        Preview Desktop View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="mt-12 text-center space-y-4">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">Ready to Implement?</h3>
            <p className="text-muted-foreground">
              All changes preserve your exact page appearance while dramatically improving SEO performance
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6">
              <Zap className="mr-2 h-5 w-5" />
              Implement SEO Optimizations
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="/preview/benjamin-franklin">
                <Eye className="mr-2 h-5 w-5" />
                Preview Benjamin Franklin 365
              </Link>
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            🔒 Your live site remains untouched until you approve the changes
          </p>
        </div>
      </div>
    </div>
  );
}
