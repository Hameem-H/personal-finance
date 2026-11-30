
import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { CalendarDays, Plus, Wallet } from 'lucide-react';

type AccountType = 'CASH' | 'BANK' | 'MOBILE_WALLET' | 'OTHER';

type FinancialAccount = {
    id: number;
    account_name: string;
    account_type: AccountType;
    currency: string;
    opening_balance: string;
    opening_date: string;
    is_active: boolean;
    ledger_account_exists: boolean;
};

type Props = {
    accounts: FinancialAccount[];
    accountTypes: AccountType[];
};

const accountTypeLabels: Record<AccountType, string> = {
    CASH: 'Cash',
    BANK: 'Bank account',
    MOBILE_WALLET: 'Mobile wallet',
    OTHER: 'Other',
};

function getLocalDate(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export default function AccountsIndex({ accounts, accountTypes }: Props) {
    const form = useForm({
        account_name: '',
        account_type: 'CASH' as AccountType,
        opening_date: getLocalDate(),
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        form.post('/accounts', {
            onSuccess: () => {
                form.reset('account_name');
            },
        });
    }

    return (
        <>
            <Head title="Financial Accounts" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Financial accounts
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage the accounts where you keep your money.
                    </p>
                </div>

                <section className="rounded-xl border bg-card p-5 shadow-sm">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                            <Plus className="size-5" />
                        </div>
                        <div>
                            <h2 className="font-semibold">
                                Add a financial account
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Create a cash, bank, or mobile wallet account.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={submit} className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-3">
                            <div className="space-y-2">
                                <label
                                    htmlFor="account_name"
                                    className="text-sm font-medium"
                                >
                                    Account name
                                </label>
                                <input
                                    id="account_name"
                                    type="text"
                                    value={form.data.account_name}
                                    onChange={(event) =>
                                        form.setData(
                                            'account_name',
                                            event.target.value,
                                        )
                                    }
                                    placeholder="e.g. Personal Cash"
                                    maxLength={150}
                                    required
                                    className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                                />
                                {form.errors.account_name && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.account_name}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label
                                    htmlFor="account_type"
                                    className="text-sm font-medium"
                                >
                                    Account type
                                </label>
                                <select
                                    id="account_type"
                                    value={form.data.account_type}
                                    onChange={(event) =>
                                        form.setData(
                                            'account_type',
                                            event.target.value as AccountType,
                                        )
                                    }
                                    required
                                    className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                                >
                                    {accountTypes.map((type) => (
                                        <option key={type} value={type}>
                                            {accountTypeLabels[type]}
                                        </option>
                                    ))}
                                </select>
                                {form.errors.account_type && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.account_type}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label
                                    htmlFor="opening_date"
                                    className="text-sm font-medium"
                                >
                                    Opening date
                                </label>
                                <input
                                    id="opening_date"
                                    type="date"
                                    value={form.data.opening_date}
                                    onChange={(event) =>
                                        form.setData(
                                            'opening_date',
                                            event.target.value,
                                        )
                                    }
                                    required
                                    className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                                />
                                {form.errors.opening_date && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.opening_date}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs text-muted-foreground">
                                Currency: BDT. Opening balance will initially
                                be zero.
                            </p>

                            <button
                                type="submit"
                                disabled={form.processing}
                                className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Plus className="size-4" />
                                {form.processing
                                    ? 'Creating...'
                                    : 'Create account'}
                            </button>
                        </div>
                    </form>
                </section>

                <section className="rounded-xl border bg-card shadow-sm">
                    <div className="flex items-center justify-between border-b p-5">
                        <div>
                            <h2 className="font-semibold">Your accounts</h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {accounts.length} account
                                {accounts.length === 1 ? '' : 's'} registered
                            </p>
                        </div>
                        <Wallet className="size-5 text-muted-foreground" />
                    </div>

                    {accounts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
                            <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                                <Wallet className="size-6 text-muted-foreground" />
                            </div>
                            <h3 className="mt-4 font-medium">
                                No financial accounts yet
                            </h3>
                            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                                Create your first account using the form above.
                                Your accounts will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y">
                            {accounts.map((account) => (
                                <div
                                    key={account.id}
                                    className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                                            <Wallet className="size-5 text-muted-foreground" />
                                        </div>

                                        <div>
                                            <h3 className="font-medium">
                                                {account.account_name}
                                            </h3>
                                            <p className="mt-1 text-sm text-muted-foreground">
                                                {accountTypeLabels[account.account_type]}
                                            </p>
                                            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                                <CalendarDays className="size-3" />
                                                Opened {account.opening_date}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="sm:text-right">
                                        <p className="font-semibold tabular-nums">
                                            ৳{Number(account.opening_balance).toFixed(2)}
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            {account.is_active
                                                ? 'Active'
                                                : 'Inactive'}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <p className="text-center text-xs text-muted-foreground">
                    Personal Finance · All amounts in Bangladeshi Taka (BDT)
                </p>
            </div>
        </>
    );
}

AccountsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Accounts',
            href: '/accounts',
        },
    ],
};
