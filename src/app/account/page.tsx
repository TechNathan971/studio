
"use client"

import React, { useState, useRef, useEffect, useActionState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useFormStatus } from 'react-dom';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarInset } from "@/components/ui/sidebar"
import { Header } from "@/components/layout/header"
import { SidebarNav } from "@/components/layout/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import { updateUserProfile } from './actions';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? 'Saving...' : 'Save Profile'}
        </Button>
    )
}

export default function AccountPage() {
  const { toast } = useToast();
  
  const [savedName, setSavedName] = useState("Admin User");
  const [savedEmail, setSavedEmail] = useState("admin@example.com");

  const [avatarSrc, setAvatarSrc] = useState("https://placehold.co/100x100.png");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const initialState = { message: null, errors: {} };
  const [state, dispatch] = useActionState(updateUserProfile, initialState);
  
  useEffect(() => {
    if (state?.message) {
      if(state.errors) {
         toast({
          title: "Error",
          description: state.message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "Profile Updated",
          description: state.message,
        });
      }
    }
  }, [state, toast]);

  const handleUpdatePassword = () => {
     toast({
      title: "Password Updated",
      description: "Your password has been changed successfully.",
    });
  };

  const handleSaveChanges = () => {
    toast({
      title: "Preferences Saved",
      description: "Your notification settings have been updated.",
    });
  };
  
  const handlePhotoChangeClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setAvatarSrc(e.target.result as string);
          toast({
            title: "Photo Changed",
            description: "Your profile picture has been updated.",
          });
        }
      };
      reader.readAsDataURL(file);
    }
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
          <Link href="/support" className="w-full">
            <Button variant="outline" className="w-full">Get Help</Button>
          </Link>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          <div>
            <h1 className="text-lg font-semibold md:text-2xl">Account Settings</h1>
            <p className="text-muted-foreground">Manage your account, profile, and notification settings.</p>
          </div>
          
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
            </TabsList>
            <TabsContent value="profile">
              <form action={dispatch}>
                <Card>
                  <CardHeader>
                    <CardTitle>Profile</CardTitle>
                    <CardDescription>This is how others will see you on the site.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-20 w-20">
                        <AvatarImage src={avatarSrc} alt="@user" data-ai-hint="user avatar" />
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                      <Input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        className="hidden" 
                        accept="image/*"
                      />
                      <Button variant="outline" type="button" onClick={handlePhotoChangeClick}>Change Photo</Button>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" name="name" defaultValue={savedName} />
                       {state?.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" defaultValue={savedEmail} />
                      {state?.errors?.email && <p className="text-sm text-destructive">{state.errors.email[0]}</p>}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <SubmitButton />
                  </CardFooter>
                </Card>
              </form>
            </TabsContent>
            <TabsContent value="security">
              <Card>
                <CardHeader>
                  <CardTitle>Security</CardTitle>
                  <CardDescription>Update your password and manage account security.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input id="current-password" type="password" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <Input id="new-password" type="password" />
                  </div>
                   <div className="grid gap-2">
                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                    <Input id="confirm-password" type="password" />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button onClick={handleUpdatePassword}>Update Password</Button>
                </CardFooter>
              </Card>
            </TabsContent>
            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle>Notifications</CardTitle>
                  <CardDescription>Manage how you receive notifications.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                    <div className="space-y-0.5">
                      <Label>Product Updates</Label>
                      <p className="text-xs text-muted-foreground">
                        Receive emails about new features and product updates.
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                    <div className="space-y-0.5">
                      <Label>Security Alerts</Label>
                       <p className="text-xs text-muted-foreground">
                        Receive emails about suspicious activity in your account.
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                   <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                    <div className="space-y-0.5">
                      <Label>Weekly Reports</Label>
                       <p className="text-xs text-muted-foreground">
                        Get a summary of your account activity delivered weekly.
                      </p>
                    </div>
                    <Switch />
                  </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSaveChanges}>Save Preferences</Button>
                </CardFooter>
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
