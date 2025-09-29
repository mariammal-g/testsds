<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContractRenewalReminder extends Model
{
    protected $fillable = [
        'contract_id',
        'days_before',
        'enabled',
    ];

    public function contract()
    {
        return $this->belongsTo(Contract::class);
    }
}
