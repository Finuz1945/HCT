<?php

namespace Database\Seeders;

use App\Models\Categories;
use Illuminate\Database\Seeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         Categories::create([
            'name' => 'Researches',
            'description' => 'The Researches category contains research activities conducted at HCT, including scientific studies, experiments, data analysis, and research outcomes that contribute to the advancement of science and technology.'
        ]);

        Categories::create([
            'name' => 'Innovations',
            'description' => 'The Innovations category focuses on new ideas and breakthroughs developed by HCT, including products, methods, and creative solutions derived from research and technological development.'
        ]);
        Categories::create([
            'name' => 'Events',
            'description' => 'The Events category provides information about activities organized or participated in by HCT, such as seminars, workshops, training sessions, conferences, and other collaborative events.'
        ]);
        Categories::create([
            'name' => 'Technologies',
            'description' => 'The Technologies category showcases technologies developed, utilized, or researched at HCT, including systems, tools, and platforms that support research, innovation, and real-world implementation.'
        ]);
    }
}
