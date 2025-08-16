
"use client"

import React from 'react';
import Link from 'next/link';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarInset } from "@/components/ui/sidebar"
import { Header } from "@/components/layout/header"
import { SidebarNav } from "@/components/layout/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useSearch } from "@/hooks/use-search"


export default function SupportPage() {
    const { searchQuery, setSearchQuery } = useSearch();

    const faqs = [
        {
            question: "How do I create a new cluster?",
            answer: "To create a new cluster, navigate to the 'Clusters' page and click the 'Create Cluster' button. Follow the on-screen instructions to configure and launch your new cluster."
        },
        {
            question: "Where can I find my billing information?",
            answer: "You can find your billing information by clicking on your user avatar in the top right corner and selecting 'Billing' from the dropdown menu, or by visiting the billing page directly."
        },
        {
            question: "How can I import data into a collection?",
            answer: "From the 'Collections' view, select the desired database and collection. Click the 'Import Data' button and choose your file format to begin the import process."
        },
        {
            question: "Can I add other users to my project?",
            answer: "Yes, you can manage user permissions by going to 'Settings' and navigating to the 'Users' tab. From there, you can invite new members and assign roles."
        }
    ];

    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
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
            <div>
                <h1 className="text-lg font-semibold md:text-2xl">Support Center</h1>
                <p className="text-muted-foreground">Find help and answers to your questions.</p>
            </div>
          </div>
          
          <Card>
            <CardHeader>
                <CardTitle>Search Documentation</CardTitle>
                <CardDescription>Have a question? Find the answer in our documentation.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Search for answers..." 
                        className="pl-8" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full" defaultValue={filteredFaqs.length > 0 ? "item-0" : undefined}>
                    {filteredFaqs.length > 0 ? (
                        filteredFaqs.map((faq, index) => (
                            <AccordionItem value={`item-${index}`} key={index}>
                                <AccordionTrigger>{faq.question}</AccordionTrigger>
                                <AccordionContent>
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))
                    ) : (
                        <p className="text-muted-foreground text-center py-4">No results found.</p>
                    )}
                </Accordion>
            </CardContent>
          </Card>
           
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
