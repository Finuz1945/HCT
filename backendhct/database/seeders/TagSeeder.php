<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Tag;

class TagSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $tags = [
            'Laravel',
            'PHP',
            'Backend',
            'Frontend',
            'JavaScript',
            'React',
            'Vue.js',
            'Next.js',
            'Database',
            'MySQL',
            'API',
            'RESTful',
            'Authentication',
            'Security',
            'Performance',
            'Testing',
            'Deployment',
            'DevOps',
            'Docker',
            'Web Development',
        ];

        foreach ($tags as $tagName) {
            Tag::firstOrCreate(
                ['name' => $tagName],
                ['slug' => \Illuminate\Support\Str::slug($tagName)]
            );
        }

        $this->command->info('Tags seeded successfully!');
    }
}
