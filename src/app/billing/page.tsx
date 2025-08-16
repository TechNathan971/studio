
"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarInset } from "@/components/ui/sidebar"
import { Header } from "@/components/layout/header"
import { SidebarNav } from "@/components/layout/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CreditCard, PlusCircle } from 'lucide-react'
import { useToast } from "@/hooks/use-toast"

const billingHistory = [
    { id: "inv-001", date: "Feb 20, 2024", amount: "$150.00", status: "Paid" },
    { id: "inv-002", date: "Jan 20, 2024", amount: "$150.00", status: "Paid" },
    { id: "inv-003", date: "Dec 20, 2023", amount: "$150.00", status: "Paid" },
];

const paymentMethods = [
    { id: "pm-001", type: "Visa", ending: "1234", expiry: "08/2026" },
    { id: "pm-002", type: "Mastercard", ending: "5678", expiry: "11/2025" },
];

type PaymentMethod = typeof paymentMethods[0];

export default function BillingPage() {
  const { toast } = useToast();
  const [isChangePlanOpen, setIsChangePlanOpen] = useState(false);
  const [isAddPaymentOpen, setIsAddPaymentOpen] = useState(false);
  const [isEditPaymentOpen, setIsEditPaymentOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);


  const handleDownloadInvoice = (invoiceId: string) => {
    toast({
      title: "Downloading Invoice",
      description: `Invoice ${invoiceId} is being downloaded.`,
    });
  }

  const handleEditClick = (method: PaymentMethod) => {
    setSelectedMethod(method);
    setIsEditPaymentOpen(true);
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
          <div>
            <h1 className="text-lg font-semibold md:text-2xl">Billing</h1>
            <p className="text-muted-foreground">Manage your subscription and billing details.</p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Current Plan</CardTitle>
                    <CardDescription>You are currently on the Pro plan.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <p className="text-4xl font-bold">$49<span className="text-lg font-normal text-muted-foreground">/mo</span></p>
                        <p className="text-sm text-muted-foreground">
                            Includes up to 10 users, 20GB of storage, and priority support.
                        </p>
                    </div>
                </CardContent>
                <CardFooter>
                    <Dialog open={isChangePlanOpen} onOpenChange={setIsChangePlanOpen}>
                        <DialogTrigger asChild>
                            <Button>Change Plan</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Change Subscription Plan</DialogTitle>
                                <DialogDescription>Select a new plan that fits your needs.</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <Select defaultValue="pro">
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a plan" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="free">Free - $0/mo</SelectItem>
                                        <SelectItem value="pro">Pro - $49/mo</SelectItem>
                                        <SelectItem value="enterprise">Enterprise - Contact Us</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setIsChangePlanOpen(false)}>Cancel</Button>
                                <Button onClick={() => setIsChangePlanOpen(false)}>Confirm Change</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Payment Methods</CardTitle>
                    <CardDescription>Your saved payment methods.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   {paymentMethods.map(method => (
                       <div key={method.id} className="flex items-center justify-between p-3 border rounded-md">
                            <div className="flex items-center gap-3">
                                <CreditCard className="h-8 w-8 text-muted-foreground" />
                                <div>
                                    <p className="font-medium">{method.type} ending in {method.ending}</p>
                                    <p className="text-sm text-muted-foreground">Expires {method.expiry}</p>
                                </div>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => handleEditClick(method)}>Edit</Button>
                       </div>
                   ))}
                </CardContent>
                <CardFooter>
                    <Dialog open={isAddPaymentOpen} onOpenChange={setIsAddPaymentOpen}>
                        <DialogTrigger asChild>
                           <Button variant="outline"><PlusCircle className="mr-2 h-4 w-4" /> Add Payment Method</Button>
                        </DialogTrigger>
                         <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Add a New Payment Method</DialogTitle>
                                <DialogDescription>Enter your new payment details below.</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="card-number" className="text-right">Card Number</Label>
                                    <Input id="card-number" placeholder="**** **** **** 1234" className="col-span-3" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="expiry" className="text-right">Expiry</Label>
                                    <Input id="expiry" placeholder="MM/YY" className="col-span-3" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="cvc" className="text-right">CVC</Label>
                                    <Input id="cvc" placeholder="123" className="col-span-3" />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setIsAddPaymentOpen(false)}>Cancel</Button>
                                <Button onClick={() => setIsAddPaymentOpen(false)}>Save Card</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardFooter>
            </Card>
          </div>

          <Card>
            <CardHeader>
                <CardTitle>Billing History</CardTitle>
                <CardDescription>View and download your past invoices.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Invoice</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {billingHistory.map(invoice => (
                            <TableRow key={invoice.id}>
                                <TableCell className="font-medium">{invoice.id}</TableCell>
                                <TableCell>{invoice.date}</TableCell>
                                <TableCell>{invoice.amount}</TableCell>
                                <TableCell><Badge variant="default">{invoice.status}</Badge></TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm" onClick={() => handleDownloadInvoice(invoice.id)}>Download</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>
           
            <Dialog open={isEditPaymentOpen} onOpenChange={setIsEditPaymentOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Payment Method</DialogTitle>
                        <DialogDescription>Update your payment details.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="edit-card-number" className="text-right">Card Number</Label>
                            <Input id="edit-card-number" defaultValue={`**** **** **** ${selectedMethod?.ending}`} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="edit-expiry" className="text-right">Expiry</Label>
                            <Input id="edit-expiry" defaultValue={selectedMethod?.expiry} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="edit-cvc" className="text-right">CVC</Label>
                            <Input id="edit-cvc" placeholder="123" className="col-span-3" />
                        </div>
                    </div>
                    <DialogFooter>
                         <Button variant="destructive" className="mr-auto">Delete</Button>
                        <Button variant="outline" onClick={() => setIsEditPaymentOpen(false)}>Cancel</Button>
                        <Button onClick={() => setIsEditPaymentOpen(false)}>Save Changes</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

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
