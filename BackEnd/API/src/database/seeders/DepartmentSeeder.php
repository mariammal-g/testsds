<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Department;

class DepartmentSeeder extends Seeder
{
    public function run(): void
    {
        $departments = [
            'Finance',
            'Legal',
            'Procurement',
            'Operations',
            'Human Resources',
            'Sales',
            'IT',
            'Marketing',
        ];

        foreach ($departments as $name) {
            Department::updateOrCreate(['name' => $name], ['is_active' => true]);
        }
    }
}


