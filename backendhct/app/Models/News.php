<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class News extends Model
{
    protected $table = 'news';
    
    protected $fillable = [
        'id',
        'user_id',
        'category_id',
        'title',
        'slug',
        'excerpt',
        'content',
        'thumbnail',
        'status',
        'published_at',
    ];

    protected $casts = [
        'published_at' => 'datetime',
    ];

    /**
     * Automatically create slug from title
     */
    public function setTitleAttribute($value)
    {
        $this->attributes['title'] = $value;
        $this->attributes['slug'] = Str::slug($value);
    }

    /**
     * Relationship: News belongs to one User
     */
    public function author()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * Relationship: News belongs to one Category (for backward compatibility)
     */
    public function category()
    {
        return $this->belongsTo(Categories::class, 'category_id');
    }

    /**
     * Relationship: News has many Categories via pivot table (Many-to-Many)
     */
    public function categories()
    {
        return $this->belongsToMany(Categories::class, 'news_category', 'news_id', 'category_id');
    }

    /**
     * Relationship: News has many Tags (Many-to-Many)
     */
    public function tags()
    {
        return $this->belongsToMany(Tag::class, 'news_tag');
    }
}
