<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Contract extends Model
{
    use HasFactory, SoftDeletes;

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'effective_date' => 'date',
            'review_deadline' => 'date',
            'renewal_date' => 'date',
            'expiry_date' => 'date',
            'auto_renewal' => 'boolean',
        ];
    }

    public function owner()
    {
        return $this->belongsTo(User::class, 'internal_business_owner_id');
    }

    public function assignedReviewer()
    {
        return $this->belongsTo(User::class, 'assigned_reviewer_id');
    }

    public function contractType()
    {
        return $this->belongsTo(ContractType::class);
    }

    public function department()
    {
        return $this->belongsTo(Department::class);
    }

    public function netPaymentTerm()
    {
        return $this->belongsTo(NetPaymentTerm::class, 'net_payment_term_id');
    }

    public function uploader()
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }

	public function documents()
	{
		return $this->hasMany(ContractDocument::class);
	}

	public function reviewers()
	{
		return $this->hasMany(ContractReviewer::class)->orderBy('sequence_order');
	}

	public function renewalReminders()
	{
		return $this->hasMany(ContractRenewalReminder::class);
	}
}


