<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        
    \DB::table('products')->insert([
        ['name' => 'Premium Dog Food', 'price' => 45.00, 'image' => 'dog_food.jpg'],
        ['name' => 'Interactive Cat Toy', 'price' => 15.00, 'image' => 'cat_toy.jpg'],
        ['name' => 'Orthopedic Pet Bed', 'price' => 60.00, 'image' => 'pet_bed.jpg'],
        ['name' => 'Bird Swing Toy', 'price' => 12.00, 'image' => 'bird_toy.jpg'],
        ['name' => 'Hamster Wheel', 'price' => 20.00, 'image' => 'hamster.jpg'],
        ['name' => 'Fish Tank Filter', 'price' => 35.00, 'image' => 'fish_filter.jpg'],
        ['name' => 'Dog Leather Leash', 'price' => 25.00, 'image' => 'leash.jpg'],
        ['name' => 'Cat Grooming Brush', 'price' => 18.00, 'image' => 'brush.jpg'],
        ['name' => 'Rabbit Hay Rack', 'price' => 14.00, 'image' => 'hay.jpg'],
        ['name' => 'Pet Carrier Bag', 'price' => 55.00, 'image' => 'carrier.jpg'],
        ['name' => 'Colorful Bird Perch', 'price' => 8.00, 'image' => 'perch.jpg'],
        ['name' => 'Automatic Fountain', 'price' => 40.00, 'image' => 'fountain.jpg'],
    ]);

    }
}
