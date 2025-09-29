<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\NetPaymentTerm;

class NetPaymentTermSeeder extends Seeder
{
    public function run(): void
    {
        $terms = [
            ['name' => 'Net 15', 'days' => 15],
            ['name' => 'Net 30', 'days' => 30],
            ['name' => 'Net 45', 'days' => 45],
            ['name' => 'Net 60', 'days' => 60],
            ['name' => 'Due on Receipt', 'days' => null],
        ];

        foreach ($terms as $term) {
            NetPaymentTerm::updateOrCreate(
                ['name' => $term['name']],
                ['days' => $term['days'], 'is_active' => true]
            );
        }
    }
}


