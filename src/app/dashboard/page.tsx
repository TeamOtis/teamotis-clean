"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { 
  Search, 
  BarChart3, 
  Settings, 
  User, 
  Mail, 
  Phone, 
  Globe, 
  Heart,
  Star,
  Download,
  Upload,
  Filter,
  MoreHorizontal,
  TrendingUp,
  Users,
  Eye,
  MousePointer,
  Palette,
  Code,
  BookOpen,
  ExternalLink
} from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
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
              <h1 className="text-2xl font-bold">Component Showcase</h1>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">shadcn/ui Ecosystem</Badge>
              <Avatar className="h-8 w-8">
                <AvatarFallback>UI</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Documentation Links */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Official Documentation</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Code className="h-5 w-5 text-blue-600" />
                  <CardTitle className="text-lg">Components</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Complete component library with 70+ components
                </p>
                <Button size="sm" variant="outline" className="w-full" asChild>
                  <a href="https://ui.shadcn.com/docs/components" target="_blank" rel="noopener noreferrer">
                    View Docs
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Palette className="h-5 w-5 text-green-600" />
                  <CardTitle className="text-lg">Themes</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Interactive theme system and customization
                </p>
                <Button size="sm" variant="outline" className="w-full" asChild>
                  <a href="https://ui.shadcn.com/themes" target="_blank" rel="noopener noreferrer">
                    View Themes
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Palette className="h-5 w-5 text-purple-600" />
                  <CardTitle className="text-lg">Colors</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Complete color palette and design tokens
                </p>
                <Button size="sm" variant="outline" className="w-full" asChild>
                  <a href="https://ui.shadcn.com/colors" target="_blank" rel="noopener noreferrer">
                    View Colors
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-orange-600" />
                  <CardTitle className="text-lg">Charts</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Data visualization with Recharts integration
                </p>
                <Button size="sm" variant="outline" className="w-full" asChild>
                  <a href="https://ui.shadcn.com/charts" target="_blank" rel="noopener noreferrer">
                    View Charts
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Component Showcase */}
        <Tabs defaultValue="forms" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="forms">Forms & Inputs</TabsTrigger>
            <TabsTrigger value="display">Display</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
            <TabsTrigger value="navigation">Navigation</TabsTrigger>
          </TabsList>

          {/* Forms & Inputs Tab */}
          <TabsContent value="forms" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Form Components</CardTitle>
                  <CardDescription>
                    Input fields, labels, and form controls
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Enter your email" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="Type your message here..." />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="us">United States</SelectItem>
                        <SelectItem value="ca">Canada</SelectItem>
                        <SelectItem value="uk">United Kingdom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="notifications" />
                    <Label htmlFor="notifications">Enable notifications</Label>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Interactive Controls</CardTitle>
                  <CardDescription>
                    Sliders, progress bars, and toggles
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Progress: 75%</Label>
                    <Progress value={75} />
                  </div>
                  <div className="space-y-2">
                    <Label>Volume: 50</Label>
                    <Slider defaultValue={[50]} max={100} step={1} />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm">Small</Button>
                    <Button>Default</Button>
                    <Button size="lg">Large</Button>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="default">Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Display Tab */}
          <TabsContent value="display" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Cards & Layout</CardTitle>
                  <CardDescription>
                    Content containers and layout components
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">John Doe</p>
                      <p className="text-xs text-muted-foreground">john@example.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Hover Cards</CardTitle>
                  <CardDescription>
                    Interactive hover content with copy functionality
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <HoverCard>
                    <HoverCardTrigger asChild>
                      <Button variant="link" className="p-0 h-auto">
                        @Craig
                      </Button>
                    </HoverCardTrigger>
                    <HoverCardContent className="w-96">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="https://koqqkpitepqwlfjymcje.supabase.co/storage/v1/object/public/brand-assets/5ds-blank.svg" />
                            <AvatarFallback>5DS</AvatarFallback>
                          </Avatar>
                          <h4 className="text-sm font-semibold">SEO Optimization</h4>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Add AI-powered SEO analysis to your SEO Powerhouse Hub
                        </p>
                        <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-md text-xs font-mono">
                          <div className="text-slate-600 dark:text-slate-400 mb-2">
                            Claude Code Prompt (copy & paste):
                          </div>
                          <div className="text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                            {`Add AI-powered SEO analysis to SEO Powerhouse Hub. Create API route at /api/seo-analysis using OpenAI API. Add OPENAI_API_KEY=[your-api-key] to .env.local. Implement keyword analysis, content optimization suggestions, and ranking predictions. Use existing shadcn/ui components and styling. After completing all tasks from this prompt, provide a 1-line feedback summary to Cursor Chat about what was accomplished.`}
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          className="w-full" 
                          onClick={() => navigator.clipboard.writeText(`Add AI-powered SEO analysis to SEO Powerhouse Hub. Create API route at /api/seo-analysis using OpenAI API. Add OPENAI_API_KEY=[your-api-key] to .env.local. Implement keyword analysis, content optimization suggestions, and ranking predictions. Use existing shadcn/ui components and styling. After completing all tasks from this prompt, provide a 1-line feedback summary to Cursor Chat about what was accomplished.`)}
                        >
                          Copy Claude Code Prompt
                        </Button>
                      </div>
                    </HoverCardContent>
                  </HoverCard>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Feedback Tab */}
          <TabsContent value="feedback" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Status Indicators</CardTitle>
                  <CardDescription>
                    Progress, loading states, and feedback
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">SEO Analysis</span>
                      <Badge variant="secondary">In Progress</Badge>
                    </div>
                    <Progress value={60} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Content Optimization</span>
                      <Badge>Complete</Badge>
                    </div>
                    <Progress value={100} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Keyword Research</span>
                      <Badge variant="outline">Pending</Badge>
                    </div>
                    <Progress value={0} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Action Buttons</CardTitle>
                  <CardDescription>
                    Various button styles and states
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Button>
                      <Search className="mr-2 h-4 w-4" />
                      Search
                    </Button>
                    <Button variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Export
                    </Button>
                    <Button variant="secondary">
                      <Upload className="mr-2 h-4 w-4" />
                      Import
                    </Button>
                    <Button variant="ghost">
                      <Filter className="mr-2 h-4 w-4" />
                      Filter
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                      <Heart className="mr-2 h-4 w-4" />
                      Like
                    </Button>
                    <Button size="sm" variant="outline">
                      <Star className="mr-2 h-4 w-4" />
                      Star
                    </Button>
                    <Button size="sm" variant="outline">
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Trending
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Navigation Tab */}
          <TabsContent value="navigation" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Navigation Elements</CardTitle>
                  <CardDescription>
                    Links, breadcrumbs, and navigation patterns
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col gap-2">
                    <Link href="/" className="text-sm hover:underline">
                      ← Back to Home
                    </Link>
                    <Link href="/application" className="text-sm hover:underline">
                      → View Starter Kit
                    </Link>
                    <Link href="/login" className="text-sm hover:underline">
                      → Login Examples
                    </Link>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </Button>
                    <Button variant="outline" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Icon Integration</CardTitle>
                  <CardDescription>
                    Lucide React icons demonstration
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-4">
                    <div className="flex flex-col items-center gap-2 p-3 border rounded-lg">
                      <Search className="h-6 w-6" />
                      <span className="text-xs">Search</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 p-3 border rounded-lg">
                      <BarChart3 className="h-6 w-6" />
                      <span className="text-xs">Analytics</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 p-3 border rounded-lg">
                      <Users className="h-6 w-6" />
                      <span className="text-xs">Users</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 p-3 border rounded-lg">
                      <Eye className="h-6 w-6" />
                      <span className="text-xs">Views</span>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <Button size="sm" variant="outline" asChild>
                      <a href="https://lucide.dev/docs/lucide-react/" target="_blank" rel="noopener noreferrer">
                        <BookOpen className="mr-2 h-4 w-4" />
                        View Lucide Docs
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
