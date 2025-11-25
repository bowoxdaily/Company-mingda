# Backend Integration Guide

Panduan untuk mengintegrasikan frontend dengan Laravel backend.

## 📡 API Endpoints yang Diperlukan

### 1. Contact Form Submission

```
POST /api/contact
Content-Type: application/json

{
  "name": "string",
  "email": "string",
  "phone": "string",
  "subject": "string",
  "message": "string"
}
```

### 2. Job Application Submission

```
POST /api/careers/apply
Content-Type: multipart/form-data

{
  "fullName": "string",
  "email": "string",
  "phone": "string",
  "position": "string",
  "experience": "string",
  "education": "string",
  "coverLetter": "string",
  "resume": "file (PDF)"
}
```

### 3. Get Job Listings (Optional)

```
GET /api/careers/jobs
Response: Array of job objects
```

### 4. Get Products (Optional)

```
GET /api/products
Response: Array of product objects
```

## 🔧 Environment Variables

Buat file `.env.local` di root folder `next-fe`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 📝 File yang Perlu Dimodifikasi

### 1. Contact Form (`app/contact/page.tsx`)

Ganti fungsi `handleSubmit`:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      alert("Thank you for contacting us! We will get back to you soon.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } else {
      alert("Failed to send message. Please try again.");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("An error occurred. Please try again later.");
  }
};
```

### 2. Job Application Form (`app/careers/page.tsx`)

Ganti fungsi `handleSubmit`:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const formDataToSend = new FormData();
  Object.keys(formData).forEach((key) => {
    if (key === "resume" && formData[key]) {
      formDataToSend.append(key, formData[key]);
    } else if (key !== "resume") {
      formDataToSend.append(key, formData[key]);
    }
  });

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/careers/apply`,
      {
        method: "POST",
        body: formDataToSend,
      }
    );

    if (response.ok) {
      alert("Application submitted successfully! We will contact you soon.");
      setShowApplicationForm(false);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        position: "",
        experience: "",
        education: "",
        coverLetter: "",
        resume: null,
      });
    } else {
      alert("Failed to submit application. Please try again.");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("An error occurred. Please try again later.");
  }
};
```

## 🗄️ Laravel Backend Setup

### 1. Create Controllers

```bash
php artisan make:controller Api/ContactController
php artisan make:controller Api/CareerController
```

### 2. Create Models & Migrations

```bash
php artisan make:model ContactMessage -m
php artisan make:model JobApplication -m
```

### 3. Update Routes (`routes/api.php`)

```php
Route::post('/contact', [ContactController::class, 'store']);
Route::post('/careers/apply', [CareerController::class, 'apply']);
Route::get('/careers/jobs', [CareerController::class, 'jobs']);
```

### 4. Configure CORS

Update `config/cors.php`:

```php
'allowed_origins' => ['http://localhost:3000'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
```

## 📧 Email Notifications

Konfigurasikan Laravel untuk mengirim email notifikasi:

```bash
php artisan make:mail JobApplicationReceived
php artisan make:mail ContactMessageReceived
```

## 🔐 Security Considerations

1. **CSRF Protection**: Next.js dan Laravel API tidak memerlukan CSRF token untuk API routes
2. **Rate Limiting**: Implementasi rate limiting di Laravel untuk mencegah spam
3. **Validation**: Pastikan semua input divalidasi di backend
4. **File Upload**: Validasi tipe file, ukuran, dan scan untuk malware

## 📊 Database Schema

### Contact Messages Table

```sql
CREATE TABLE contact_messages (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'replied') DEFAULT 'new',
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Job Applications Table

```sql
CREATE TABLE job_applications (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  position VARCHAR(255) NOT NULL,
  experience VARCHAR(50) NOT NULL,
  education VARCHAR(100) NOT NULL,
  cover_letter TEXT NOT NULL,
  resume_path VARCHAR(500) NOT NULL,
  status ENUM('new', 'reviewing', 'interview', 'accepted', 'rejected') DEFAULT 'new',
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

## 🧪 Testing

### Test API Endpoints

```bash
# Contact Form
curl -X POST http://localhost:8000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","subject":"test","message":"Test message"}'

# Job Application
curl -X POST http://localhost:8000/api/careers/apply \
  -F "fullName=Test User" \
  -F "email=test@example.com" \
  -F "phone=08123456789" \
  -F "position=Developer" \
  -F "experience=2-5" \
  -F "education=bachelor" \
  -F "coverLetter=Test cover letter" \
  -F "resume=@/path/to/resume.pdf"
```

## 🚀 Next Steps

1. Setup Laravel backend dengan endpoints yang diperlukan
2. Buat `.env.local` di Next.js dengan API URL
3. Update fungsi submit di Contact dan Careers page
4. Test integrasi secara menyeluruh
5. Deploy backend dan frontend
6. Update environment variables di production

## 📚 Additional Resources

- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
- [Laravel API Resources](https://laravel.com/docs/eloquent-resources)
- [Laravel File Storage](https://laravel.com/docs/filesystem)
