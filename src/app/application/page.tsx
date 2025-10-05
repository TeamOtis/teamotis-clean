"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { 
  Search, 
  BarChart3, 
  Target, 
  TrendingUp, 
  Users, 
  Eye, 
  MousePointer,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertCircle,
  Sparkles,
  Globe,
  FileText,
  Zap
} from "lucide-react";
import Link from "next/link";

export default function Application() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  ← Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold">SEO Powerhouse Hub</h1>
                <p className="text-sm text-muted-foreground">Your Starter Kit</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <Sparkles className="mr-1 h-3 w-3" />
                Demo Mode
              </Badge>
              <Avatar className="h-8 w-8">
                <AvatarFallback>CH</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-12">
          <div className="space-y-4">
            <Badge variant="outline" className="text-sm">
              🎯 SEO Optimization Demo
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Welcome to Your SEO Powerhouse Hub
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Optimize your teamotis.net website to rank #1 in Google for Poker t-shirts, Oracle Decks, and Benjamin Franklin content
            </p>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="keywords">Keywords</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Focus Areas */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Focus Areas
                  </CardTitle>
                  <CardDescription>
                    Your three main SEO verticals for teamotis.net optimization
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                          <Globe className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Poker T-shirts</h3>
                          <p className="text-sm text-muted-foreground">E-commerce SEO optimization</p>
                        </div>
                      </div>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                          <Sparkles className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Oracle Decks</h3>
                          <p className="text-sm text-muted-foreground">Spiritual content optimization</p>
                        </div>
                      </div>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                          <FileText className="h-5 w-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Benjamin Franklin</h3>
                          <p className="text-sm text-muted-foreground">Historical content optimization</p>
                        </div>
                      </div>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Quick Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Overall Progress</span>
                      <span className="text-sm font-medium">68%</span>
                    </div>
                    <Progress value={68} />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Keywords Tracked</span>
                      <Badge variant="outline">247</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Pages Optimized</span>
                      <Badge variant="outline">12</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Avg. Position</span>
                      <Badge variant="outline">#15.3</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* URL Preservation Notice */}
            <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950 dark:border-amber-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-800 dark:text-amber-200">
                  <AlertCircle className="h-5 w-5" />
                  URL Preservation Required
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-amber-700 dark:text-amber-300">
                  <strong>Important:</strong> The URL{" "}
                  <code className="bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded text-sm">
                    https://www.teamotis.net/general-8
                  </code>{" "}
                  must be preserved as it contains oracle deck information that's tied to this specific URL.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Keywords Tab */}
          <TabsContent value="keywords" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Keyword Research</CardTitle>
                  <CardDescription>
                    Discover high-value keywords for your focus areas
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="keyword-input">Enter a keyword</Label>
                    <div className="flex gap-2">
                      <Input 
                        id="keyword-input" 
                        placeholder="e.g., poker t-shirts" 
                        className="flex-1"
                      />
                      <HoverCard>
                        <HoverCardTrigger asChild>
                          <Button size="sm">
                            <Search className="h-4 w-4" />
                          </Button>
                        </HoverCardTrigger>
                        <HoverCardContent className="w-96">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-8 w-8">
                                <AvatarImage src="https://koqqkpitepqwlfjymcje.supabase.co/storage/v1/object/public/brand-assets/5ds-blank.svg" />
                                <AvatarFallback>5DS</AvatarFallback>
                              </Avatar>
                              <h4 className="text-sm font-semibold">AI Keyword Research</h4>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Connect AI-powered keyword research to your SEO Powerhouse Hub
                            </p>
                            <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-md text-xs font-mono">
                              <div className="text-slate-600 dark:text-slate-400 mb-2">
                                Claude Code Prompt (copy & paste):
                              </div>
                              <div className="text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                                {`Add AI-powered keyword research to SEO Powerhouse Hub. Create API route at /api/keyword-research using OpenAI API. Add OPENAI_API_KEY=[your-api-key] to .env.local. Implement keyword suggestions, search volume analysis, and competition scoring. Use existing shadcn/ui components and styling. After completing all tasks from this prompt, provide a 1-line feedback summary to Cursor Chat about what was accomplished.`}
                              </div>
                            </div>
                            <Button 
                              size="sm" 
                              className="w-full" 
                              onClick={() => navigator.clipboard.writeText(`Add AI-powered keyword research to SEO Powerhouse Hub. Create API route at /api/keyword-research using OpenAI API. Add OPENAI_API_KEY=[your-api-key] to .env.local. Implement keyword suggestions, search volume analysis, and competition scoring. Use existing shadcn/ui components and styling. After completing all tasks from this prompt, provide a 1-line feedback summary to Cursor Chat about what was accomplished.`)}
                            >
                              Copy Claude Code Prompt
                            </Button>
                          </div>
                        </HoverCardContent>
                      </HoverCard>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium">Top Keywords</h4>
                    <div className="space-y-2">
                      {[
                        { keyword: "poker t-shirts", volume: "12,100", position: "#8" },
                        { keyword: "oracle cards", volume: "8,900", position: "#12" },
                        { keyword: "benjamin franklin quotes", volume: "6,500", position: "#15" },
                        { keyword: "poker apparel", volume: "4,200", position: "#22" },
                        { keyword: "tarot cards online", volume: "3,800", position: "#18" }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{item.keyword}</p>
                            <p className="text-sm text-muted-foreground">{item.volume} searches/month</p>
                          </div>
                          <div className="text-right">
                            <Badge variant={parseInt(item.position.replace('#', '')) <= 10 ? "default" : "secondary"}>
                              {item.position}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ranking Tracker</CardTitle>
                  <CardDescription>
                    Monitor your keyword positions over time
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    {[
                      { keyword: "poker t-shirts", current: 8, previous: 15, change: "+7" },
                      { keyword: "oracle cards", current: 12, previous: 18, change: "+6" },
                      { keyword: "benjamin franklin", current: 15, previous: 22, change: "+7" },
                      { keyword: "poker apparel", current: 22, previous: 28, change: "+6" },
                      { keyword: "tarot cards", current: 18, previous: 25, change: "+7" }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-medium">{item.keyword}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm text-muted-foreground">
                              #{item.current}
                            </span>
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${
                                item.change.startsWith('+') 
                                  ? 'text-green-600 border-green-200' 
                                  : 'text-red-600 border-red-200'
                              }`}
                            >
                              {item.change}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Content Tab */}
          <TabsContent value="content" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Content Optimization</CardTitle>
                  <CardDescription>
                    Optimize your existing content for better rankings
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="content-url">Page URL</Label>
                    <Input 
                      id="content-url" 
                      placeholder="https://www.teamotis.net/general-8" 
                      value="https://www.teamotis.net/general-8"
                      readOnly
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="content-analysis">Content Analysis</Label>
                    <Textarea 
                      id="content-analysis" 
                      placeholder="Paste your content here for optimization suggestions..."
                      rows={6}
                    />
                  </div>
                  
                  <HoverCard>
                    <HoverCardTrigger asChild>
                      <Button className="w-full">
                        <Zap className="mr-2 h-4 w-4" />
                        Optimize Content
                      </Button>
                    </HoverCardTrigger>
                    <HoverCardContent className="w-96">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="https://koqqkpitepqwlfjymcje.supabase.co/storage/v1/object/public/brand-assets/5ds-blank.svg" />
                            <AvatarFallback>5DS</AvatarFallback>
                          </Avatar>
                          <h4 className="text-sm font-semibold">AI Content Optimization</h4>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Add AI-powered content optimization to your SEO Powerhouse Hub
                        </p>
                        <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-md text-xs font-mono">
                          <div className="text-slate-600 dark:text-slate-400 mb-2">
                            Claude Code Prompt (copy & paste):
                          </div>
                          <div className="text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                            {`Add AI-powered content optimization to SEO Powerhouse Hub. Create API route at /api/content-optimization using OpenAI API. Add OPENAI_API_KEY=[your-api-key] to .env.local. Implement content analysis, keyword density optimization, readability improvements, and SEO score calculation. Use existing shadcn/ui components and styling. After completing all tasks from this prompt, provide a 1-line feedback summary to Cursor Chat about what was accomplished.`}
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          className="w-full" 
                          onClick={() => navigator.clipboard.writeText(`Add AI-powered content optimization to SEO Powerhouse Hub. Create API route at /api/content-optimization using OpenAI API. Add OPENAI_API_KEY=[your-api-key] to .env.local. Implement content analysis, keyword density optimization, readability improvements, and SEO score calculation. Use existing shadcn/ui components and styling. After completing all tasks from this prompt, provide a 1-line feedback summary to Cursor Chat about what was accomplished.`)}
                        >
                          Copy Claude Code Prompt
                        </Button>
                      </div>
                    </HoverCardContent>
                  </HoverCard>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>SEO Score</CardTitle>
                  <CardDescription>
                    Current optimization score for your content
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold text-green-600">78/100</div>
                    <Progress value={78} className="h-2" />
                    <p className="text-sm text-muted-foreground">Good - Room for improvement</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Keyword Density</span>
                      <div className="flex items-center gap-2">
                        <Progress value={85} className="w-20 h-2" />
                        <span className="text-sm font-medium">85%</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Readability</span>
                      <div className="flex items-center gap-2">
                        <Progress value={72} className="w-20 h-2" />
                        <span className="text-sm font-medium">72%</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Meta Tags</span>
                      <div className="flex items-center gap-2">
                        <Progress value={90} className="w-20 h-2" />
                        <span className="text-sm font-medium">90%</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Internal Links</span>
                      <div className="flex items-center gap-2">
                        <Progress value={65} className="w-20 h-2" />
                        <span className="text-sm font-medium">65%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    Traffic Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Total Visits</span>
                      <span className="font-semibold">12,847</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Organic Traffic</span>
                      <span className="font-semibold">8,432</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Bounce Rate</span>
                      <span className="font-semibold">42%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Avg. Session</span>
                      <span className="font-semibold">2m 34s</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Page Load Speed</span>
                      <Badge variant="secondary">2.1s</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Core Web Vitals</span>
                      <Badge variant="secondary">Good</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Mobile Friendly</span>
                      <Badge>Yes</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">SSL Certificate</span>
                      <Badge>Active</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Top Pages
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {[
                      { page: "/general-8", visits: "3,247", change: "+12%" },
                      { page: "/poker-t-shirts", visits: "2,891", change: "+8%" },
                      { page: "/oracle-decks", visits: "2,156", change: "+15%" },
                      { page: "/benjamin-franklin", visits: "1,834", change: "+6%" }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">{item.page}</p>
                          <p className="text-xs text-muted-foreground">{item.visits} visits</p>
                        </div>
                        <Badge variant="outline" className="text-green-600 border-green-200">
                          {item.change}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Integration Hover Card */}
            <Card>
              <CardHeader>
                <CardTitle>Analytics Integration</CardTitle>
                <CardDescription>
                  Connect your analytics tools for real-time data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <HoverCard>
                    <HoverCardTrigger asChild>
                      <Button variant="outline">
                        <BarChart3 className="mr-2 h-4 w-4" />
                        Google Analytics
                      </Button>
                    </HoverCardTrigger>
                    <HoverCardContent className="w-96">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="https://koqqkpitepqwlfjymcje.supabase.co/storage/v1/object/public/brand-assets/5ds-blank.svg" />
                            <AvatarFallback>5DS</AvatarFallback>
                          </Avatar>
                          <h4 className="text-sm font-semibold">Google Analytics Integration</h4>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Connect Google Analytics to your SEO Powerhouse Hub for real-time data
                        </p>
                        <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-md text-xs font-mono">
                          <div className="text-slate-600 dark:text-slate-400 mb-2">
                            Claude Code Prompt (copy & paste):
                          </div>
                          <div className="text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                            {`Add Google Analytics integration to SEO Powerhouse Hub. Create API route at /api/analytics using Google Analytics API. Add GOOGLE_ANALYTICS_API_KEY=[your-api-key] to .env.local. Implement traffic data fetching, page performance metrics, and user behavior analysis. Use existing shadcn/ui components and styling. After completing all tasks from this prompt, provide a 1-line feedback summary to Cursor Chat about what was accomplished.`}
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          className="w-full" 
                          onClick={() => navigator.clipboard.writeText(`Add Google Analytics integration to SEO Powerhouse Hub. Create API route at /api/analytics using Google Analytics API. Add GOOGLE_ANALYTICS_API_KEY=[your-api-key] to .env.local. Implement traffic data fetching, page performance metrics, and user behavior analysis. Use existing shadcn/ui components and styling. After completing all tasks from this prompt, provide a 1-line feedback summary to Cursor Chat about what was accomplished.`)}
                        >
                          Copy Claude Code Prompt
                        </Button>
                      </div>
                    </HoverCardContent>
                  </HoverCard>

                  <HoverCard>
                    <HoverCardTrigger asChild>
                      <Button variant="outline">
                        <Search className="mr-2 h-4 w-4" />
                        Search Console
                      </Button>
                    </HoverCardTrigger>
                    <HoverCardContent className="w-96">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="https://koqqkpitepqwlfjymcje.supabase.co/storage/v1/object/public/brand-assets/5ds-blank.svg" />
                            <AvatarFallback>5DS</AvatarFallback>
                          </Avatar>
                          <h4 className="text-sm font-semibold">Google Search Console</h4>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Connect Google Search Console for search performance data
                        </p>
                        <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-md text-xs font-mono">
                          <div className="text-slate-600 dark:text-slate-400 mb-2">
                            Claude Code Prompt (copy & paste):
                          </div>
                          <div className="text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                            {`Add Google Search Console integration to SEO Powerhouse Hub. Create API route at /api/search-console using Google Search Console API. Add GOOGLE_SEARCH_CONSOLE_API_KEY=[your-api-key] to .env.local. Implement search performance data, keyword rankings, and click-through rates. Use existing shadcn/ui components and styling. After completing all tasks from this prompt, provide a 1-line feedback summary to Cursor Chat about what was accomplished.`}
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          className="w-full" 
                          onClick={() => navigator.clipboard.writeText(`Add Google Search Console integration to SEO Powerhouse Hub. Create API route at /api/search-console using Google Search Console API. Add GOOGLE_SEARCH_CONSOLE_API_KEY=[your-api-key] to .env.local. Implement search performance data, keyword rankings, and click-through rates. Use existing shadcn/ui components and styling. After completing all tasks from this prompt, provide a 1-line feedback summary to Cursor Chat about what was accomplished.`)}
                        >
                          Copy Claude Code Prompt
                        </Button>
                      </div>
                    </HoverCardContent>
                  </HoverCard>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
