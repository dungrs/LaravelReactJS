<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // User::factory()->create([
        //     'name' => 'Thiều Lê Dũng',
        //     'email' => 'dungnhung1209@gmail.com',
        //     'password' => Hash::make('dungnhung'),
        //     'address' => '310 Co Nhue, Ha Noi',
        //     'phone' => '091188136'
        // ]);

        $this->call([
            UserSeeder::class
        ]);
    }
}
