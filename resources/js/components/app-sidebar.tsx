import { Link } from '@inertiajs/react';
import {
    ArrowLeftRight,
    ChartNoAxesCombined,
    HandCoins,
    LayoutDashboard,
    Receipt,
    Settings,
    Wallet,
} from 'lucide-react';

import AppLogo from '@/components/app-logo';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';

const mainNavItems = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        title: 'Accounts',
        href: '/accounts',
        icon: Wallet,
    },
    {
        title: 'Transactions',
        href: '/transactions',
        icon: ArrowLeftRight,
    },
    {
        title: 'Budgets',
        href: '/budgets',
        icon: ChartNoAxesCombined,
    },
    {
        title: 'Income',
        href: '/income',
        icon: HandCoins,
    },
    {
        title: 'Obligations',
        href: '/obligations',
        icon: Receipt,
    },
    {
        title: 'Reports',
        href: '/reports',
        icon: ChartNoAxesCombined,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="px-2">
                <div className="px-2 pb-2 pt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Finance
                </div>

                <SidebarMenu>
                    {mainNavItems.map((item) => (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                tooltip={item.title}
                                isActive={
                                    item.href === '/dashboard'
                                        ? window.location.pathname === '/dashboard'
                                        : window.location.pathname.startsWith(item.href)
                                }
                            >
                                <Link href={item.href}>
                                    <item.icon />
                                    <span>{item.title}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>

                <div className="px-2 pb-2 pt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Preferences
                </div>

                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip="Settings">
                            <Link href="/settings/profile">
                                <Settings />
                                <span>Settings</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
