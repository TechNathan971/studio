
"use client"

import React from 'react';
import Link from 'next/link';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarInset } from "@/components/ui/sidebar"
import { Header } from "@/components/layout/header"
import { SidebarNav } from "@/components/layout/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const { toast } = useToast();

  const handleSaveChanges = () => {
    toast({
      title: "Settings Saved",
      description: "Your application settings have been updated.",
    });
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
          <div>
            <h1 className="text-lg font-semibold md:text-2xl">Application Settings</h1>
            <p className="text-muted-foreground">Configure your application settings and preferences.</p>
          </div>
          
          <div className="grid gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>General</CardTitle>
                    <CardDescription>General settings for the application dashboard.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                    <div className="space-y-0.5">
                      <Label>Default Dashboard View</Label>
                       <p className="text-xs text-muted-foreground">
                        Choose the default page to load after login.
                      </p>
                    </div>
                    <Select defaultValue="dashboard">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select a page" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="dashboard">Dashboard</SelectItem>
                            <SelectItem value="clusters">Clusters</SelectItem>
                            <SelectItem value="charts">Charts</SelectItem>
                        </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                    <div className="space-y-0.5">
                      <Label>Enable AI Suggestions</Label>
                       <p className="text-xs text-muted-foreground">
                        Allow AI to provide suggestions across the app.
                      </p>
                    </div>
                    <Switch defaultChecked/>
                  </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSaveChanges}>Save Changes</Button>
                </CardFooter>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Appearance</CardTitle>
                    <CardDescription>Customize the look and feel of the application.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                    <div className="space-y-0.5">
                      <Label>Theme</Label>
                       <p className="text-xs text-muted-foreground">
                        Select your preferred color scheme.
                      </p>
                    </div>
                    <Select defaultValue="system">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select a theme" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="light">Light</SelectItem>
                            <SelectItem value="dark">Dark</SelectItem>
                            <SelectItem value="system">System</SelectItem>
                        </SelectContent>
                    </Select>
                  </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSaveChanges}>Save Changes</Button>
                </CardFooter>
            </Card>
          </div>

          <footer className="mt-auto border-t pt-4 text-center text-sm text-muted-foreground">
              <Link href="/billing" className="px-2 hover:text-primary">Billing</Link>
              <Link href="/support" className="px-2 hover:text-primary">Support Docs</Link>
              <Link href="/support" className="px-2 hover:text-primary">Feedback</Link>
          </footer>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
