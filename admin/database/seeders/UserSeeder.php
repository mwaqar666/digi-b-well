<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            "name" => "Test User",
            "email" => "test@example.com",
            "password" => Hash::make("password"),
            "email_verified_at" => now(),
            "remember_token" => Str::random(10),
        ]);
    }
}
