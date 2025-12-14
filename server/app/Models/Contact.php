<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Contact extends Model
{
    protected $fillable = [
        'full_name',
        'email',
        'project_type',
        'message',
        'status',
        'ip_address',
    ];

    public function comments()
    {
        return $this->hasMany(EnquiryComment::class, 'enquiry_id')
            ->where('enquiry_type', 'contact');
    }
}
