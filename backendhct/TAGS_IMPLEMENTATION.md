# 📚 Tags Database Schema & Implementation

## Overview

Implementasi complete system untuk menangani **tags** pada news articles dengan proper database structure dan relationship management untuk scalability dengan data yang banyak.

---

## 📊 Database Structure

### 1. **Tags Table** (`tags`)

```
| Column | Type | Notes |
|--------|------|-------|
| id | bigint (PK) | Auto-increment |
| name | varchar(255) | Unique tag name |
| slug | varchar(255) | Unique URL-friendly slug (auto-generated) |
| created_at | timestamp | |
| updated_at | timestamp | |
```

**Indexed Columns:**

-   `name` - Untuk quick search dan filtering
-   `slug` - Untuk URL-friendly access

### 2. **News_Tag Table (Pivot)** (`news_tag`)

```
| Column | Type | Notes |
|--------|------|-------|
| id | bigint (PK) | Auto-increment |
| news_id | bigint (FK) | Reference to news.id |
| tag_id | bigint (FK) | Reference to tags.id |
| created_at | timestamp | |
| updated_at | timestamp | |
```

**Constraints:**

-   Composite unique constraint: `(news_id, tag_id)` - Prevents duplicate relationships
-   Indexes on `news_id` dan `tag_id` - Fast query performance
-   Foreign keys tidak di-enforce di database (untuk MariaDB compatibility), tapi dihandle di aplikasi

**Relationship:** Many-to-Many (News has many Tags, Tag belongs to many News)

---

## 🔧 Models

### **Tag Model** (`app/Models/Tag.php`)

```php
class Tag extends Model {
    protected $fillable = ['name', 'slug'];

    // Auto-create slug when name is set
    public function setNameAttribute($value) { ... }

    // Relationship: Many tags belong to many news
    public function news() { ... }
}
```

### **News Model** (`app/Models/News.php`)

```php
class News extends Model {
    // ... existing relationships ...

    // Relationship: News has many Tags (Many-to-Many)
    public function tags() {
        return $this->belongsToMany(Tag::class, 'news_tag');
    }
}
```

---

## 🚀 API Implementation

### **NewsController Changes**

#### **Create News dengan Tags**

```php
public function store(Request $request) {
    // Validate
    $request->validate([
        'tags' => 'nullable|array',
        'tags.*' => 'string|max:50',
    ]);

    // Create news...
    $news = News::create([...]);

    // Handle tags - cari atau buat, lalu attach
    if ($request->has('tags') && is_array($request->tags)) {
        $tagIds = [];
        foreach ($request->tags as $tagName) {
            $tag = Tag::firstOrCreate(
                ['name' => $tagName],
                ['slug' => Str::slug($tagName)]
            );
            $tagIds[] = $tag->id;
        }
        $news->tags()->sync($tagIds);
    }

    return response()->json($news->load(['tags']), 201);
}
```

#### **Update News dengan Tags**

```php
public function update(Request $request, $id) {
    $news = News::findOrFail($id);
    $news->update($request->only([...]));

    // Update tags - menggunakan sync() untuk replace
    if ($request->has('tags') && is_array($request->tags)) {
        $tagIds = [];
        foreach ($request->tags as $tagName) {
            $tag = Tag::firstOrCreate(
                ['name' => $tagName],
                ['slug' => Str::slug($tagName)]
            );
            $tagIds[] = $tag->id;
        }
        $news->tags()->sync($tagIds);
    }

    return response()->json($news->load(['tags']));
}
```

#### **Delete News (dengan tag cleanup)**

```php
public function destroy($id) {
    $news = News::findOrFail($id);
    $news->tags()->detach(); // Hapus semua tag relationships
    $news->delete();
    return response()->json(['message' => 'Deleted']);
}
```

### **TagController** (New)

```php
class TagController extends Controller {
    // List semua tags dengan count
    public function index() {
        return Tag::withCount('news')
            ->orderBy('name')
            ->get();
    }

    // Get tag dengan related news
    public function show($slug) {
        return Tag::where('slug', $slug)
            ->with('news:id,title,slug,excerpt,thumbnail,status,published_at')
            ->firstOrFail();
    }
}
```

### **API Routes** (Updated)

```php
// Public routes
Route::get('/tags', [TagController::class, 'index']);
Route::get('/tags/{slug}', [TagController::class, 'show']);

// Protected routes (News dengan tags support)
Route::post('/news', [NewsController::class, 'store']);
Route::put('/news/{id}', [NewsController::class, 'update']);
Route::delete('/news/{id}', [NewsController::class, 'destroy']);
```

---

## 💾 Frontend Integration

### **Form Submission** (Next.js)

```typescript
const handleSubmit = async () => {
    const formData = new FormData();

    // Add categories
    form.category_id.forEach((catId) => {
        formData.append("category_id[]", catId);
    });

    // Add tags
    form.tags.forEach((tag) => {
        formData.append("tags[]", tag);
    });

    // Send to API
    const res = await fetch(`${apiUrl}/api/news`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
    });
};
```

### **Tag Input with ADD Button** (Next.js)

```typescript
const addTag = () => {
    if (form.tagInput.trim() && !form.tags.includes(form.tagInput.trim())) {
        setForm((f) => ({
            ...f,
            tags: [...f.tags, f.tagInput.trim()],
            tagInput: "",
        }));
    }
};

// Support Enter key
onKeyPress={(e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        addTag();
    }
}}
```

---

## 📈 Scalability Features

### **Performance Optimizations**

1. **Indexes on Foreign Keys** - Fast joins ketika querying by news or tag
2. **Unique Composite Index** - Prevents duplicate entries efficiently
3. **Slug Columns** - Enables URL-friendly access to tags
4. **Tag Count Queries** - `withCount('news')` untuk analytics tanpa N+1 queries

### **Handling Large Data**

-   **Auto-create Tags** - `firstOrCreate()` prevents duplicate tag creation
-   **Sync Method** - Efficiently update relationships (deletes old, creates new)
-   **Batch Operations** - Support untuk multiple tags per article
-   **Search-friendly** - Slug memudahkan filtering dan pagination

### **Pagination Example** (untuk tag listing)

```php
public function index(Request $request) {
    return Tag::withCount('news')
        ->orderBy('name')
        ->paginate($request->input('per_page', 15));
}
```

---

## 🧪 Testing Data

### **Create Tag via API**

```bash
POST /api/news
{
  "title": "My Article",
  "category_id": [1],
  "content": "...",
  "tags": ["laravel", "php", "backend"],
  ...
}
```

### **Query Tags with Usage Count**

```bash
GET /api/tags
Response:
[
  { "id": 1, "name": "laravel", "slug": "laravel", "news_count": 5 },
  { "id": 2, "name": "php", "slug": "php", "news_count": 8 }
]
```

### **Get Articles by Tag**

```bash
GET /api/tags/laravel
Response:
{
  "id": 1,
  "name": "laravel",
  "news": [
    { "id": 1, "title": "...", "slug": "..." },
    ...
  ]
}
```

---

## 📋 Migration Files Created

1. **2025_12_31_000001_create_tags_table.php**

    - Creates `tags` table with name, slug, timestamps

2. **2025_12_31_000002_create_news_tag_table.php**
    - Creates pivot table untuk many-to-many relationship
    - Unique constraint pada `(news_id, tag_id)`
    - Indexed columns untuk performance

---

## ✅ Status

-   [x] Database tables created (tags, news_tag)
-   [x] Models created (Tag, updated News)
-   [x] API endpoints implemented
-   [x] Frontend form integration
-   [x] Multi-tag input support
-   [x] Scalable for large datasets
-   [x] Migrations successful

---

## 🚀 Next Steps (Optional)

1. **Add Tag Categories** - Group tags by category (e.g., Languages, Frameworks)
2. **Tag Auto-suggestion** - Show existing tags when user types
3. **Trending Tags Widget** - Display popular tags on homepage
4. **Tag Analytics** - Track tag usage over time
5. **Tag Synonym Management** - Map similar tags to one canonical tag

---

**Database Schema:** ✅ Ready for production with massive data scalability
