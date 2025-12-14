<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Quote extends Model
{
    protected $fillable = [
        'full_name',
        'email',
        'company',
        'project_type',
        'project_details',
        'budget',
        'timeline',
        'status',
        'ip_address',
    ];

    public function comments()
    {
        return $this->hasMany(EnquiryComment::class, 'enquiry_id')
            ->where('enquiry_type', 'quote');
    }
}
