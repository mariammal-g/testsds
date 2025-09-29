<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContractRequest;
use App\Models\Contract;
use App\Models\ContractType;
use App\Models\Department;
use App\Models\NetPaymentTerm;
use Illuminate\Http\JsonResponse;

class ContractController extends Controller
{
    public function store(StoreContractRequest $request): JsonResponse
    {
        $data = $request->validated();
        
        return \DB::transaction(function () use ($request, $data) {
            // Create the contract
            $contract = Contract::create([
                'internal_business_owner_id' => $data['internal_business_owner_id'],//
                'name' => $data['name'],//
                'vendor_id' => $data['vendor_id'], //
                'contract_type_id' => $data['contract_type_id'] ?? null,//
                'department_id' => $data['department_id'] ?? null,//
                'effective_date' => $data['effective_date'],//
                'renewal_date' => $data['date_mode'] === 'renewal' ? $data['renewal_date'] : null, //
                'expiry_date' => $data['date_mode'] === 'expiry' ? $data['expiry_date'] : null,//
                'auto_renewal' => (bool)($data['auto_renewal'] ?? false),
                'notice_days' => $data['notice_days'] ?? null,//
                'net_payment_term_id' => $data['net_payment_term_id'] ?? null,//
                'value' => $data['value'] ?? null,// contract _value
                'review_deadline' => $data['review_deadline'],//
                'status' => 'under_review',
                'created_by' => $request->user()->id,
                'updated_by' => $request->user()->id,
            ]);

            // Store the document
            $file = $request->file('document');
            $path = $file->store('contracts/' . $contract->id . '/documents', 'public');

            \App\Models\ContractDocument::create([
                'contract_id' => $contract->id,
                'version_number' => 1,
                'original_filename' => $file->getClientOriginalName(),
                'storage_path' => $path,
                'mime' => $file->getClientMimeType(),
                'size_bytes' => $file->getSize(),
                'uploaded_by' => $request->user()->id,
            ]);

            // Add reviewers
            foreach (($data['reviewers'] ?? []) as $idx => $reviewerId) {
                \App\Models\ContractReviewer::create([
                    'contract_id' => $contract->id,
                    'reviewer_user_id' => $reviewerId,//
                    'sequence_order' => $idx + 1,
                    'review_mode' => $data['review_mode'] ?? 'ordered',
                    'status' => 'pending',
                ]);
            }

            // Add renewal reminders
            foreach (($data['reminders'] ?? []) as $days) {
                \App\Models\ContractRenewalReminder::create([
                    'contract_id' => $contract->id,
                    'days_before' => (int)$days,
                    'enabled' => true,
                ]);
            }

            return response()->json([
                'message' => 'Contract uploaded successfully',
                'data' => $contract->load(['documents', 'reviewers', 'renewalReminders']),
            ], 201);
        });
    }

    public function show(Contract $contract): JsonResponse
    {
        return response()->json($contract);
    }

    public function options(): JsonResponse
    {
        return response()->json([
            'contract_types' => ContractType::query()->where('is_active', true)->orderBy('name')->get(),
            'departments' => Department::query()->where('is_active', true)->orderBy('name')->get(),
            'net_payment_terms' => NetPaymentTerm::query()->where('is_active', true)->orderBy('days')->get(),
        ]);
    }
}


