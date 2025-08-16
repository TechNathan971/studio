
"use client"

import React, { useState } from 'react'
import Link from 'next/link';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarInset } from "@/components/ui/sidebar"
import { Header } from "@/components/layout/header"
import { SidebarNav } from "@/components/layout/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { collections } from "@/lib/data"
import { Trash2, PlusCircle, Upload, List, Columns, FileJson } from 'lucide-react'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"
import { useSearch } from "@/hooks/use-search"

export default function CollectionsPage() {
    const [docs, setDocs] = useState(collections);
    const { toast } = useToast();
    const { searchQuery } = useSearch();

    const filteredDocs = docs.filter(doc =>
        doc.product_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc._id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = (id: string) => {
        setDocs(docs.filter(doc => doc._id !== id));
        toast({
            title: "Success!",
            description: `Document ${id} has been deleted.`,
        });
    }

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
                            <h1 className="text-lg font-semibold md:text-2xl">Collections</h1>
                            <p className="text-muted-foreground">Viewing documents in `ecommerce.products`</p>
                        </div>
                        <div className="flex gap-2">
                           <Button variant="outline"><Upload className="mr-2 h-4 w-4"/> Import Data</Button>
                           <Button><PlusCircle className="mr-2 h-4 w-4"/> Insert Document</Button>
                        </div>
                    </div>

                    <Tabs defaultValue="table" className="w-full">
                        <div className="flex justify-end">
                            <TabsList>
                                <TabsTrigger value="table"><Columns className="mr-2 h-4 w-4" />Table</TabsTrigger>
                                <TabsTrigger value="json"><FileJson className="mr-2 h-4 w-4" />JSON</TabsTrigger>
                                <TabsTrigger value="list"><List className="mr-2 h-4 w-4" />List</TabsTrigger>
                            </TabsList>
                        </div>
                        <TabsContent value="table">
                            <Card>
                                <CardContent className="p-0">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>_id</TableHead>
                                                <TableHead>Product Name</TableHead>
                                                <TableHead>Quantity</TableHead>
                                                <TableHead>Price</TableHead>
                                                <TableHead>In Stock</TableHead>
                                                <TableHead><span className="sr-only">Actions</span></TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {filteredDocs.map((doc) => (
                                                <TableRow key={doc._id} className="group/row">
                                                    <TableCell className="font-medium">{doc._id}</TableCell>
                                                    <TableCell>{doc.product_name}</TableCell>
                                                    <TableCell>{doc.quantity}</TableCell>
                                                    <TableCell>${doc.price}</TableCell>
                                                    <TableCell>{doc.in_stock ? "Yes" : "No"}</TableCell>
                                                    <TableCell>
                                                        <AlertDialog>
                                                            <AlertDialogTrigger asChild>
                                                                <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover/row:opacity-100">
                                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                                </Button>
                                                            </AlertDialogTrigger>
                                                            <AlertDialogContent>
                                                                <AlertDialogHeader>
                                                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                                    <AlertDialogDescription>
                                                                        This action cannot be undone. This will permanently delete the document.
                                                                    </AlertDialogDescription>
                                                                </AlertDialogHeader>
                                                                <AlertDialogFooter>
                                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                                    <AlertDialogAction onClick={() => handleDelete(doc._id)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                                                </AlertDialogFooter>
                                                            </AlertDialogContent>
                                                        </AlertDialog>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>
                        </TabsContent>
                        <TabsContent value="json">
                             <Card>
                                <CardContent className="p-4">
                                     <pre className="text-sm bg-muted p-4 rounded-md overflow-x-auto">{JSON.stringify(filteredDocs, null, 2)}</pre>
                                </CardContent>
                             </Card>
                        </TabsContent>
                        <TabsContent value="list">
                           <Card>
                                <CardContent className="p-4 grid gap-4">
                                    {filteredDocs.map(doc => (
                                        <div key={doc._id} className="p-3 border rounded-md flex justify-between items-center group/row">
                                            <div>
                                                <p className="font-mono text-sm">{doc._id}</p>
                                                <p className="text-muted-foreground">{doc.product_name}</p>
                                            </div>
                                             <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover/row:opacity-100">
                                                        <Trash2 className="h-4 w-4 text-destructive" />
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            This action cannot be undone. This will permanently delete the document.
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                        <AlertDialogAction onClick={() => handleDelete(doc._id)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    ))}
                                </CardContent>
                           </Card>
                        </TabsContent>
                    </Tabs>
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
