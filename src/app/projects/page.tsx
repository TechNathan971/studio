
"use client"

import React from 'react';
import Link from 'next/link';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarInset } from "@/components/ui/sidebar"
import { Header } from "@/components/layout/header"
import { SidebarNav } from "@/components/layout/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { projects } from "@/lib/data"
import { MoreVertical, Users, Database, Clock, PlusCircle } from "lucide-react"
import { useSearch } from "@/hooks/use-search"

export default function ProjectsPage() {
  const { searchQuery } = useSearch();

  const filteredProjects = projects.filter(project => 
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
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
            <h1 className="text-lg font-semibold md:text-2xl">Projects</h1>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> Create Project</Button>
          </div>

          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <Card key={project.name} className="flex flex-col group/card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{project.name}</CardTitle>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover/card:opacity-100">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Project Settings</DropdownMenuItem>
                        <DropdownMenuItem>Invite Team Member</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Delete Project</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Database className="h-4 w-4" /> Clusters</span>
                    <span>{project.clusters}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Users className="h-4 w-4" /> Team Size</span>
                    <span>{project.teamSize}</span>
                  </div>
                   <div className="flex justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Clock className="h-4 w-4" /> Last Activity</span>
                    <span>{project.lastActivity}</span>
                  </div>
                </CardContent>
                <CardFooter className="mt-auto">
                  <Button variant="outline" className="w-full">View Project</Button>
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
  )
}
