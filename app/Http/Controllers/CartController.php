<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Models\Cart; // لازم ننشئ الموديل برضه

class CartController extends Controller {
    // جلب عناصر السلة
    public function index() {
        return response()->json(\DB::table('carts')->join('products', 'carts.product_id', '=', 'products.id')->select('carts.id', 'products.name', 'products.price', 'carts.quantity')->get());
    }

    public function store(Request $request) {
        // إضافة منتج جديد للسلة في الـ Database
        $cartItem = \App\Models\Cart::create([
            'product_id' => $request->product_id,
            'quantity' => $request->quantity ?? 1
        ]);
        return response()->json(['message' => 'Product added!', 'data' => $cartItem]);
    }
    
    public function destroy($id) {
        // حذف المنتج من السلة باستخدام الـ ID
        \App\Models\Cart::destroy($id);
        return response()->json(['message' => 'Item removed!']);
    }
}