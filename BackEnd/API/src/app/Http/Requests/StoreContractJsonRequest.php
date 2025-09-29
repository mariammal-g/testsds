<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreContractJsonRequest extends FormRequest
{
    // public function authorize(): bool
    // {
    //     return true;
    // }

    // public function rules(): array
    // {
        // return [
        //     'file' => ['required', 'array'],
        //     'file.filename' => ['required', 'string', 'max:255'],
        //     'file.content_base64' => ['required', 'string'],
        //     'file.mime_type' => ['required', Rule::in(['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'])],

        //     'name' => ['required', 'string', 'max:255'],
        //     'vendor_name' => ['required', 'string', 'max:255'],
        //     'internal_business_owner_id' => ['required', 'integer', 'exists:users,id'],
        //     'assigned_reviewer_id' => ['nullable', 'integer', 'exists:users,id'],

        //     'contract_type_id' => ['nullable', 'integer', 'exists:contract_types,id'],
        //     'department_id' => ['nullable', 'integer', 'exists:departments,id'],
        //     'net_payment_term_id' => ['nullable', 'integer', 'exists:net_payment_terms,id'],

        //     'effective_date' => ['required', 'date'],
        //     'review_deadline' => ['required', 'date', 'after_or_equal:effective_date'],

        //     'date_mode' => ['required', Rule::in(['renewal', 'expiry'])],

        //     'renewal_date' => ['nullable', 'required_if:date_mode,renewal', 'date', 'after_or_equal:effective_date'],
        //     'auto_renewal' => ['nullable', 'required_if:date_mode,renewal', 'boolean'],

        //     'expiry_date' => ['nullable', 'required_if:date_mode,expiry', 'date', 'after_or_equal:effective_date'],
        // ];
  //  }
}


