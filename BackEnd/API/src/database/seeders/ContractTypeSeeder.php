<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\ContractType;

class ContractTypeSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            'Master Service Agreement',
            'Non-Disclosure Agreement',
            'Purchase Agreement',
            'Lease Agreement',
            'Consulting Agreement',
            'Licensing Agreement',
        ];

        foreach ($types as $name) {
            ContractType::updateOrCreate(['name' => $name], ['is_active' => true]);
        }
    }
}


