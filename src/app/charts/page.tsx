
"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarInset } from "@/components/ui/sidebar"
import { Header } from "@/components/layout/header"
import { SidebarNav } from "@/components/layout/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { chartDashboards } from "@/lib/data"
import { PlusCircle, Filter, Bot, BarChart as BarChartIcon } from 'lucide-react'

export default function ChartsPage() {
    const [showAISuggestions, setShowAISuggestions] = useState(false);
    
    // In a real app, this would call an API.
    // e.g., createDashboard({ title, description })
    const handleCreateDashboard = () => {
      console.log("Creating dashboard...");
    };

    // e.g., addSampleDashboard('sales')
    const handleAddSample = () => {
        console.log("Adding sample dashboard...");
    };

    return (
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <h2 className="text-xl font-semibold text-sidebar-foreground">Atlas Simplified</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarNav />
          </SidebarContent>
          <SidebarFooter>
            <Button variant="outline" className="w-full">Get Help</Button>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h1 className="text-lg font-semibold md:text-2xl">Charts</h1>
                <p className="text-muted-foreground">Visualize your data with powerful dashboards.</p>
              </div>
              <div className="flex gap-2">
                  <Dialog>
                      <DialogTrigger asChild>
                          <Button variant="outline">Add Sample Dashboard</Button>
                      </DialogTrigger>
                      <DialogContent>
                          <DialogHeader>
                              <DialogTitle>Add a Sample Dashboard</DialogTitle>
                              <DialogDescription>
                                  Choose a sample dashboard to get started with visualizations.
                              </DialogDescription>
                          </DialogHeader>
                          {/* Sample dashboard options would go here */}
                          <DialogFooter>
                              <Button type="button" onClick={handleAddSample}>Add Sales Dashboard</Button>
                          </DialogFooter>
                      </DialogContent>
                  </Dialog>
                  <Dialog>
                      <DialogTrigger asChild>
                          <Button><PlusCircle className="mr-2 h-4 w-4"/> Add Dashboard</Button>
                      </DialogTrigger>
                      <DialogContent>
                          <DialogHeader>
                              <DialogTitle>Create New Dashboard</DialogTitle>
                              <DialogDescription>
                                  Give your new dashboard a title and description.
                              </DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                              <div className="grid grid-cols-4 items-center gap-4">
                                  <Label htmlFor="title" className="text-right">Title</Label>
                                  <Input id="title" placeholder="e.g., User Analytics" className="col-span-3" />
                              </div>
                              <div className="grid grid-cols-4 items-center gap-4">
                                  <Label htmlFor="description" className="text-right">Description</Label>
                                  <Input id="description" placeholder="A brief description" className="col-span-3" />
                              </div>
                          </div>
                          <DialogFooter>
                              <Button type="submit" onClick={handleCreateDashboard}>Create</Button>
                          </DialogFooter>
                      </DialogContent>
                  </Dialog>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Badge variant="secondary">Status: Active</Badge>
                  <Badge variant="secondary">Region: us-east-1</Badge>
                  
                  <Button variant="ghost" size="sm" onClick={() => setShowAISuggestions(!showAISuggestions)}>
                      <Bot className="mr-2 h-4 w-4" />
                      Suggest Filters
                  </Button>
              </div>
              <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Sort by</span>
                  <Select defaultValue="updated">
                      <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="updated">Last Updated</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="charts">Number of Charts</SelectItem>
                      </SelectContent>
                  </Select>
              </div>
            </div>

            {showAISuggestions && (
              <Card>
                  <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                          <Bot className="h-5 w-5 text-primary" /> AI Suggested Filters
                      </CardTitle>
                  </CardHeader>
                  <CardContent className="flex gap-2">
                      <Badge variant="outline" className="cursor-pointer hover:border-primary">Product: "Laptop"</Badge>
                      <Badge variant="outline" className="cursor-pointer hover:border-primary">Date Range: Last 30 Days</Badge>
                      <Badge variant="outline" className="cursor-pointer hover:border-primary">Stock &lt; 10</Badge>
                  </CardContent>
              </Card>
            )}

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {chartDashboards.map(dashboard => (
                  <Card key={dashboard.id}>
                      <CardHeader>
                          <CardTitle>{dashboard.title}</CardTitle>
                          <CardDescription>{dashboard.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <div className="relative aspect-video w-full bg-muted rounded-md overflow-hidden">
                             <Image src="https://placehold.co/600x400.png" alt="Chart preview" layout="fill" objectFit="cover" data-ai-hint="data chart" />
                          </div>
                      </CardContent>
                      <CardFooter className="flex justify-between text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                              <BarChartIcon className="h-4 w-4" />
                              <span>{dashboard.charts} charts</span>
                          </div>
                          <span>Updated {dashboard.lastUpdated}</span>
                      </CardFooter>
                  </Card>
              ))}
            </div>

            <footer className="mt-auto border-t pt-4 text-center text-sm text-muted-foreground">
                <Link href="/billing" className="px-2 hover:text-primary">Billing</Link>
                <Link href="/support" className="px-2 hover:text-primary">Support Docs</Link>
                <Link href="/support" className="px-2 hover:text-primary">Feedback</Link>
            </footer>
          </main>
        </SidebarInset>
      </SidebarProvider>
    );
}
