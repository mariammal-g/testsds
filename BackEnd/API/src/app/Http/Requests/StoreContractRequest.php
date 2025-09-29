<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreContractRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'document' => ['required', 'file', 'mimes:pdf,docx', 'max:10240'],

            'name' => ['required', 'string', 'max:255'],
            'vendor_id' => ['required', 'integer'],
            'internal_business_owner_id' => ['integer', 'exists:users,id'],
            'contract_type_id' => ['nullable', 'integer'],
            'department_id' => ['nullable', 'integer'],
            'net_payment_term_id' => ['nullable', 'integer'],

            'effective_date' => ['required', 'date'],
            'review_deadline' => ['required', 'date', 'after_or_equal:effective_date'],

            'date_mode' => ['required', Rule::in(['renewal', 'expiry'])],

            'renewal_date' => ['nullable', 'required_if:date_mode,renewal', 'date', 'after_or_equal:effective_date'],
            'auto_renewal' => ['nullable', 'required_if:date_mode,renewal', 'boolean'],

            'expiry_date' => ['nullable', 'required_if:date_mode,expiry', 'date', 'after_or_equal:effective_date'],

            'notice_days' => ['nullable', 'integer', 'min:0'],
            'value' => ['nullable', 'integer', 'min:0'],

            'review_mode' => ['nullable', Rule::in(['ordered', 'shuffled'])],
            'reviewers' => ['array'],
            'reviewers.*' => ['integer', 'exists:users,id'],
            'reminders' => ['array'],
            'reminders.*' => [Rule::in([90, 60, 30, 7])],
        ];
    }
}
