
"use client"

import React from 'react';
import Link from 'next/link';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarInset } from "@/components/ui/sidebar"
import { Header } from "@/components/layout/header"
import { SidebarNav } from "@/components/layout/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { clusters } from "@/lib/data"
import { CheckCircle, AlertTriangle, PauseCircle, MoreVertical, Play, Link as LinkIcon, Database } from "lucide-react"
import { useSearch } from "@/hooks/use-search"

const statusMap = {
  ok: { icon: CheckCircle, color: "bg-green-500", label: "Healthy" },
  warning: { icon: AlertTriangle, color: "bg-yellow-500", label: "Warning" },
  paused: { icon: PauseCircle, color: "bg-gray-500", label: "Paused" },
}

export default function ClustersPage() {
  const { searchQuery } = useSearch();

  const filteredClusters = clusters.filter(cluster => 
    cluster.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cluster.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <Link href="/support" className="w-full">
            <Button variant="outline" className="w-full">Get Help</Button>
          </Link>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold md:text-2xl">Clusters</h1>
            <Button>Create Cluster</Button>
          </div>

          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
            {filteredClusters.map((cluster) => {
              const status = statusMap[cluster.status as keyof typeof statusMap] || statusMap.paused;
              return (
                <Card key={cluster.name} className="flex flex-col group/card">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <span className={`h-3 w-3 rounded-full ${status.color}`}></span>
                        {cluster.name}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                         <div className="opacity-0 group-hover/card:opacity-100 transition-opacity">
                           <Button variant="outline" size="sm" className="h-8 gap-1">
                               {cluster.status === 'paused' ? <Play className="h-3.5 w-3.5" /> : <PauseCircle className="h-3.5 w-3.5" />}
                               <span>{cluster.status === 'paused' ? 'Resume' : 'Pause'}</span>
                           </Button>
                           <Button variant="default" size="sm" className="h-8 gap-1">
                               <LinkIcon className="h-3.5 w-3.5" />
                               <span>Connect</span>
                           </Button>
                         </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Monitoring</DropdownMenuItem>
                            <DropdownMenuItem>Edit Configuration</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Terminate</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                    <CardDescription>{status.label}</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Region</span>
                      <span>{cluster.region}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Version</span>
                      <span>{cluster.version}</span>
                    </div>
                     <div className="flex justify-between">
                      <span className="text-muted-foreground">Type</span>
                      <Badge variant="secondary">{cluster.type}</Badge>
                    </div>
                  </CardContent>
                  <CardFooter className="mt-auto">
                    <Button variant="outline" className="w-full">View Collections</Button>
                  </CardFooter>
                </Card>
              )
            })}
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
