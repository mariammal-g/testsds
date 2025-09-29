<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Role;
use App\Models\UserRoleMapping;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    { 
        // Seed lookup tables first
        $this->call([
            ContractTypeSeeder::class,
            DepartmentSeeder::class,
            NetPaymentTermSeeder::class,
        ]);

        $roles = [
            [
                'name' => 'Admin',
                'description' => 'Administrator with full access',
            ],
            [
                'name' => 'User',
                'description' => 'Regular user with limited access',
            ],
            [
                'name' => 'Moderator',
                'description' => 'Moderator with moderate access',
            ],
        ];

        foreach ($roles as $role) {
            Role::updateOrCreate(
                ['name' => $role['name']],
                ['description' => $role['description']]
            );
        }
        // Create or fetch a default admin user
        $adminUser = User::firstOrCreate(
            ['email' => 'admin@trivent.com'],
            [
                'first_name' => 'Admin',
                'last_name' => 'User',
                'password' => bcrypt('Nframes@123'),
                'status' => true,
                'email_verified_at' => now(),
                'attempts' => 0,
                'last_attempt_at' => null,
            ]
        );

        // Assign admin role to the user
        $adminRole = Role::where('name', 'Admin')->first();
        if ($adminRole) {
            UserRoleMapping::firstOrCreate([
                'user_id' => $adminUser->id,
                'role_id' => $adminRole->id,
            ]);
        }
    }
}
