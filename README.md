
# TaskFlow – Görev ve Proje Yönetim Sistemi API

## Proje Hakkında

TaskFlow, görevlerin oluşturulmasını, listelenmesini, güncellenmesini ve silinmesini sağlayan REST API tabanlı bir backend uygulamasıdır.

Sistem, farklı projelere ait görevlerin kişilere atanmasını, önceliklerinin belirlenmesini ve görev durumlarının takip edilmesini sağlar.

## Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- JSON
- Postman
- Git ve GitHub

## Proje Özellikleri

- Yeni görev oluşturma
- Tüm görevleri listeleme
- ID ile görev görüntüleme
- Görev güncelleme
- Görev silme
- Görev sorumlusu belirleme
- Proje ilişkilendirme
- Öncelik ve durum yönetimi
- UUID ile benzersiz görev kimliği oluşturma
- JSON dosyası ile kalıcı veri saklama
- Hata yönetimi
- Logger Middleware ile HTTP isteklerini kaydetme

## Proje Klasör Yapısı

```text
taskflow/
├── docs/
├── screenshots/
├── src/
│   ├── controllers/
│   │   └── taskController.js
│   ├── data/
│   │   └── tasks.json
│   ├── middleware/
│   │   └── logger.js
│   ├── models/
│   │   └── taskModel.js
│   ├── routes/
│   │   └── taskRoutes.js
│   └── app.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Kurulum ve Çalıştırma

Proje klasöründe terminal açılarak gerekli bağımlılıklar yüklenir.

```bash
npm install
```

Sunucuyu başlatmak için:

```bash
npm start
```

Sunucu adresi:

```text
http://localhost:4000
```

## API Endpointleri

| Metot | Endpoint | Açıklama |
| --- | --- | --- |
| GET | /api/tasks | Tüm görevleri listeler |
| GET | /api/tasks/:id | Belirli bir görevi getirir |
| POST | /api/tasks | Yeni görev oluşturur |
| PUT | /api/tasks/:id | Görevi günceller |
| DELETE | /api/tasks/:id | Görevi siler |

## Örnek Görev Oluşturma

POST /api/tasks

```json
{
    "title": "API tasarımı",
    "description": "API endpointlerinin hazırlanması",
    "project": "TaskFlow",
    "assignee": "Gizem Güven",
    "priority": "high",
    "status": "pending"
}
```

## Görev Öncelikleri

- low: Düşük
- medium: Orta
- high: Yüksek

## Görev Durumları

- pending: Bekliyor
- in-progress: Devam ediyor
- completed: Tamamlandı

## HTTP Durum Kodları

| Kod | Açıklama |
| --- | --- |
| 200 | Başarılı işlem |
| 201 | Yeni görev oluşturuldu |
| 400 | Geçersiz istek |
| 404 | Görev bulunamadı |

## Logger Middleware

Sisteme gelen HTTP isteklerinin metodu, adresi ve tarih-saat bilgisi terminale kaydedilir.

## Veri Saklama

Görev bilgileri src/data/tasks.json dosyasında saklanır. Sunucu yeniden başlatıldığında kayıtlı görevler korunur.

## Test Süreci

API işlemleri Postman kullanılarak test edilmiştir.

- Görev oluşturma
- Görev listeleme
- Görev detayını görüntüleme
- Görev güncelleme
- Görev silme
- Kalıcı veri kontrolü
- Geçersiz veri kontrolü
- Bulunamayan görev kontrolü
- Birden fazla görev kontrolü
- Logger Middleware kontrolü

Test ekran görüntüleri screenshots klasöründe bulunmaktadır.

## Proje Dokümantasyonu

- [Proje Tanıtımı](docs/Proje-Tanitim.pdf)
- [Veri Modeli](docs/Veri-Modeli.pdf)
- [API Tasarımı](docs/API-Tasarimi.pdf)

## Geliştirici

Gizem Güven
