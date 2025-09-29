<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContractReviewer extends Model
{
    protected $fillable = [
        'contract_id',
        'reviewer_user_id',
        'sequence_order',
        'review_mode',
        'status',
        'acted_at',
        'decline_reason',
    ];

    protected $casts = [
        'acted_at' => 'datetime',
    ];

    public function contract()
    {
        return $this->belongsTo(Contract::class);
    }

    public function reviewer()
    {
        return $this->belongsTo(User::class, 'reviewer_user_id');
    }
}
