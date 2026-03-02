<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Logo extends Model
{
   protected $table = 'logo';
   protected $fillable = ['name_logo','site_name'];
}
