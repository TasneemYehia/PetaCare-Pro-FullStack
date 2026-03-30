<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Cart extends Model
{
    // بنقول للارافيل إن الأعمدة دي مسموح نكتب فيها بيانات
    protected $fillable = ['product_id', 'quantity'];
}
