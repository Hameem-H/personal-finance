<?php

namespace App\Http\Controllers;

use App\Models\FinancialAccount;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class FinancialAccountController extends Controller
{
    private const ACCOUNT_TYPES = [
        'CASH',
        'BANK',
        'MOBILE_WALLET',
        'OTHER',
    ];

    /**
     * Display the authenticated user's financial accounts.
     */
    public function index(Request $request): Response
    {
        $accounts = $request->user()
            ->financialAccounts()
            ->with('ledgerAccount')
            ->orderBy('account_name')
            ->get()
            ->map(fn (FinancialAccount $account) => [
                'id' => $account->id,
                'account_name' => $account->account_name,
                'account_type' => $account->account_type,
                'currency' => $account->currency,
                'opening_balance' => $account->opening_balance,
                'opening_date' => $account->opening_date->toDateString(),
                'is_active' => $account->is_active,
                'ledger_account_exists' => $account->ledgerAccount !== null,
            ]);

        return Inertia::render('accounts/index', [
            'accounts' => $accounts,
            'accountTypes' => self::ACCOUNT_TYPES,
        ]);
    }

    /**
     * Store a financial account and its matching ledger account.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'account_name' => ['required', 'string', 'max:150'],
            'account_type' => ['required', 'string', 'in:'.implode(',', self::ACCOUNT_TYPES)],
            'opening_date' => ['required', 'date'],
        ]);

        DB::transaction(function () use ($request, $validated) {
            $account = $request->user()->financialAccounts()->create([
                'account_name' => trim($validated['account_name']),
                'account_type' => $validated['account_type'],
                'currency' => 'BDT',
                'opening_balance' => 0,
                'opening_date' => $validated['opening_date'],
                'is_active' => true,
            ]);

            $account->ledgerAccount()->create([
                'user_id' => $request->user()->id,
                'account_name' => 'FA-'.$account->id.' - '.$account->account_name,
                'account_type' => 'ASSET',
                'account_subtype' => $account->account_type,
                'is_system' => false,
                'is_active' => true,
            ]);
        });

        return to_route('accounts.index')
            ->with('success', 'Financial account created successfully.');
    }

    /**
     * Rename a financial account and its matching ledger account.
     */
    public function update(Request $request, int $account): RedirectResponse
    {
        $financialAccount = $request->user()
            ->financialAccounts()
            ->with('ledgerAccount')
            ->findOrFail($account);

        $validated = $request->validate([
            'account_name' => ['required', 'string', 'max:150'],
        ]);

        DB::transaction(function () use ($financialAccount, $validated) {
            $name = trim($validated['account_name']);

            $financialAccount->update([
                'account_name' => $name,
            ]);

            $financialAccount->ledgerAccount?->update([
                'account_name' => 'FA-'.$financialAccount->id.' - '.$name,
            ]);
        });

        return to_route('accounts.index')
            ->with('success', 'Financial account updated successfully.');
    }

    /**
     * Deactivate a financial account without deleting its history.
     */
    public function deactivate(Request $request, int $account): RedirectResponse
    {
        $financialAccount = $request->user()
            ->financialAccounts()
            ->with('ledgerAccount')
            ->findOrFail($account);

        DB::transaction(function () use ($financialAccount) {
            $financialAccount->update([
                'is_active' => false,
            ]);

            $financialAccount->ledgerAccount?->update([
                'is_active' => false,
            ]);
        });

        return to_route('accounts.index')
            ->with('success', 'Financial account deactivated successfully.');
    }
}
