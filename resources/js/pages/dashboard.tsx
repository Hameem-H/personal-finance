
import { Head, Link } from '@inertiajs/react';
import {
    ArrowDownLeft,
    ArrowRight,
    ArrowUpRight,
    CalendarDays,
    CirclePlus,
    HandCoins,
    Plus,
    Receipt,
    Wallet,
} from 'lucide-react';

import { dashboard } from '@/routes';

const summaryCards = [
    {
        title: 'Cash reserve',
        amount: '৳0.00',
        description: 'Available cash balance',
        icon: Wallet,
        iconStyle: 'bg-blue-500/10 text-blue-600',
    },
    {
        title: 'Monthly budget',
        amount: '৳0.00',
        description: 'Total monthly allocation',
        icon: CalendarDays,
        iconStyle: 'bg-violet-500/10 text-violet-600',
    },
    {
        title: 'Income received',
        amount: '৳0.00',
        description: 'Actual income this month',
        icon: ArrowDownLeft,
        iconStyle: 'bg-emerald-500/10 text-emerald-600',
    },
    {
        title: 'Total expenses',
        amount: '৳0.00',
        description: 'Actual spending this month',
        icon: ArrowUpRight,
        iconStyle: 'bg-rose-500/10 text-rose-600',
    },
];

const quickActions = [
    {
        title: 'Add income',
        description: 'Record money received',
        icon: ArrowDownLeft,
    },
    {
        title: 'Add expense',
        description: 'Record money spent',
        icon: ArrowUpRight,
    },
    {
        title: 'Add transaction',
        description: 'Record a transfer',
        icon: Receipt,
    },
    {
        title: 'Manage accounts',
        description: 'View financial accounts',
        icon: Wallet,
    },
];

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Page heading */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Financial overview
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Monitor your income, expenses, and budget in one
                            place.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm">
                        <CalendarDays className="size-4 text-muted-foreground" />
                        <span>{new Date().toLocaleDateString('en-US', {
                            month: 'long',
                            year: 'numeric',
                        })}</span>
                    </div>
                </div>

                {/* Summary cards */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {summaryCards.map((card) => (
                        <div
                            key={card.title}
                            className="rounded-xl border bg-card p-5 shadow-sm"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-muted-foreground">
                                    {card.title}
                                </p>
                                <div
                                    className={`flex size-10 items-center justify-center rounded-lg ${card.iconStyle}`}
                                >
                                    <card.icon className="size-5" />
                                </div>
                            </div>

                            <p className="mt-4 text-2xl font-bold tracking-tight">
                                {card.amount}
                            </p>

                            <p className="mt-1 text-xs text-muted-foreground">
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Budget and activity */}
                <div className="grid gap-6 xl:grid-cols-3">
                    <section className="rounded-xl border bg-card p-5 shadow-sm xl:col-span-2">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="font-semibold">
                                    Budget overview
                                </h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Monthly spending against your allocation
                                </p>
                            </div>
                            <Wallet className="size-5 text-muted-foreground" />
                        </div>

                        <div className="mt-8 flex flex-col items-center justify-center rounded-lg border border-dashed px-4 py-12 text-center">
                            <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                                <HandCoins className="size-6 text-muted-foreground" />
                            </div>
                            <h3 className="mt-4 font-medium">
                                No budget data yet
                            </h3>
                            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                                Your budget utilization will appear here once
                                you create your first budget and allocations.
                            </p>
                        </div>
                    </section>

                    <section className="rounded-xl border bg-card p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="font-semibold">
                                    Financial activity
                                </h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Income and expenses
                                </p>
                            </div>
                            <Receipt className="size-5 text-muted-foreground" />
                        </div>

                        <div className="mt-8 flex flex-col items-center justify-center rounded-lg border border-dashed px-4 py-12 text-center">
                            <ArrowRight className="size-6 text-muted-foreground" />
                            <p className="mt-3 text-sm text-muted-foreground">
                                Your financial activity chart will appear here
                                after you record transactions.
                            </p>
                        </div>
                    </section>
                </div>

                {/* Quick actions */}
                <section className="rounded-xl border bg-card p-5 shadow-sm">
                    <div className="mb-4">
                        <h2 className="font-semibold">Quick actions</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Common financial activities
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {quickActions.map((action) => (
                            <button
                                key={action.title}
                                type="button"
                                disabled
                                className="flex items-center gap-3 rounded-lg border p-4 text-left opacity-70 transition"
                            >
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                                    <action.icon className="size-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">
                                        {action.title}
                                    </p>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {action.description}
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Recent transactions */}
                <section className="rounded-xl border bg-card shadow-sm">
                    <div className="flex items-center justify-between border-b p-5">
                        <div>
                            <h2 className="font-semibold">
                                Recent transactions
                            </h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Your latest recorded financial activity
                            </p>
                        </div>
                        <Receipt className="size-5 text-muted-foreground" />
                    </div>

                    <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                            <CirclePlus className="size-6 text-muted-foreground" />
                        </div>
                        <h3 className="mt-4 font-medium">
                            No transactions yet
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Your income and expenses will appear here.
                        </p>
                    </div>
                </section>

                <p className="text-center text-xs text-muted-foreground">
                    Personal Finance · All amounts in Bangladeshi Taka (BDT)
                </p>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
