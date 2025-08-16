import type { LucideIcon } from 'lucide-react';
import { LayoutDashboard, Database, Table, BarChart, Settings, LifeBuoy, LogOut, Lock, User, Cog, FolderGit2 } from 'lucide-react';

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  label?: string;
  disabled?: boolean;
  external?: boolean;
  collapsible?: boolean;
  items?: NavItem[];
};

export const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Projects",
    href: "/projects",
    icon: FolderGit2,
  },
  {
    title: "Clusters",
    href: "/clusters",
    icon: Database,
  },
  {
    title: "Databases",
    href: "#",
    icon: Database,
    collapsible: true,
    items: [
        {
            title: "ecommerce",
            href: "/collections",
            icon: Table,
        },
        {
            title: "analytics",
            href: "/collections",
            icon: Table,
        },
    ]
  },
  {
    title: "Charts",
    href: "/charts",
    icon: BarChart,
  },
  {
    title: "Settings",
    href: "#",
    icon: Settings,
    collapsible: true,
    items: [
      {
        title: "Account",
        href: "/account",
        icon: User
      },
      {
        title: "Permissions",
        href: "/permissions",
        icon: Lock
      },
      {
        title: "Application",
        href: "/settings",
        icon: Cog
      }
    ]
  },
  {
    title: "Support",
    href: "/support",
    icon: LifeBuoy,
  },
];

export const userNavItems = [
    { title: 'Profile', href: '#', icon: 'User' },
    { title: 'Billing', href: '#', icon: 'CreditCard' },
    { title: 'Settings', href: '#', icon: 'Settings' },
];

export const projects = [
    { name: "Project 1", description: "Primary project for production applications.", clusters: 3, teamSize: 5, lastActivity: "2 hours ago" },
    { name: "Project 2", description: "Development and staging environment.", clusters: 2, teamSize: 8, lastActivity: "5 hours ago" },
    { name: "Data Science", description: "Analytics and machine learning workloads.", clusters: 1, teamSize: 3, lastActivity: "1 day ago" },
    { name: "Internal Tools", description: "Projects for internal company applications.", clusters: 4, teamSize: 12, lastActivity: "2 days ago" },
];

export const clusters = [
    { name: "Cluster-0", status: "ok", region: "GCP - us-east-1", version: "7.0.5", type: "M10" },
    { name: "Cluster-Prod", status: "warning", region: "AWS - eu-west-2", version: "7.0.5", type: "M40" },
    { name: "Cluster-Staging", status: "ok", region: "Azure - eastus2", version: "6.0.11", type: "M10" },
    { name: "Legacy-Cluster", status: "paused", region: "AWS - ap-southeast-1", version: "5.0.21", type: "M20" },
];

export const collections = [
    { _id: "6a5b1c...", product_name: "Laptop Pro", quantity: 50, price: 1200, in_stock: true },
    { _id: "9d8e2f...", product_name: "Wireless Mouse", quantity: 200, price: 25, in_stock: true },
    { _id: "3c4d7a...", product_name: "Mechanical Keyboard", quantity: 0, price: 150, in_stock: false },
    { _id: "8b9e1d...", product_name: "4K Monitor", quantity: 75, price: 400, in_stock: true },
    { _id: "5f6g2h...", product_name: "Webcam HD", quantity: 150, price: 60, in_stock: true },
];

export const chartDashboards = [
    { id: 1, title: "Sales Performance", description: "Tracks key sales metrics and performance indicators.", charts: 8, lastUpdated: "2 hours ago" },
    { id: 2, title: "User Engagement", description: "Monitors user activity and engagement across the platform.", charts: 12, lastUpdated: "5 hours ago" },
    { id: 3, title: "Inventory Status", description: "Real-time view of inventory levels and stock movement.", charts: 5, lastUpdated: "1 day ago" },
    { id: 4, title: "System Health", description: "Dashboard for monitoring system performance and uptime.", charts: 15, lastUpdated: "15 minutes ago" },
];

export const usageData = [
    { name: 'Reads', value: 4000 },
    { name: 'Writes', value: 3000 },
    { name: 'Connections', value: 2000 },
    { name: 'Network In', value: 2780 },
    { name: 'Network Out', value: 1890 },
];

export const healthData = [
  { name: 'Jan', cpu: 30, memory: 45 },
  { name: 'Feb', cpu: 45, memory: 50 },
  { name: 'Mar', cpu: 50, memory: 60 },
  { name: 'Apr', cpu: 55, memory: 58 },
  { name: 'May', cpu: 60, memory: 70 },
  { name: 'Jun', cpu: 58, memory: 65 },
];

export const recentActivity = [
  { description: 'New user "dev1@example.com" was invited to "Project 2".', timestamp: '5 minutes ago' },
  { description: 'Cluster "Cluster-Prod" health status changed to "Warning".', timestamp: '30 minutes ago' },
  { description: 'Deployment to "Project 1" was successful.', timestamp: '1 hour ago' },
  { description: 'Database "analytics" was created in "Data Science" project.', timestamp: '3 hours ago' },
];
