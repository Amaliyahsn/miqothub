<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Storage;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'profile_photo',
        'address', 'phone', 'gender', 'occupation'
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    protected $appends = ['profile_photo_url'];

    public function getProfilePhotoUrlAttribute()
    {
        if ($this->profile_photo) {
            return Storage::url($this->profile_photo);
        }
        
        // Default avatar jika belum upload foto
        return 'https://ui-avatars.com/api/?name='.urlencode($this->name).'&color=7F9CF5&background=EBF4FF';
    }

    public function transactions()
{
    return $this->hasMany(Transaction::class);
}

    public function courses()
    {
        return $this->belongsToMany(Course::class)
                    ->withPivot('expires_at')
                    ->withTimestamps();
    }

    // Opsional: Relasi khusus untuk mengambil kelas yang masih aktif saja
    public function activeCourses()
    {
        return $this->belongsToMany(Course::class)
                    ->withPivot('expires_at')
                    ->wherePivot('expires_at', '>', now())
                    ->orWherePivotNull('expires_at') // Untuk kelas yang tidak ada batas waktu (lifetime)
                    ->withTimestamps();
    }

}
