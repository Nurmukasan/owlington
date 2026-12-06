# ⚙️ ServiceHub — 6-топ

**Пән:** «Деректерді басқарудың заманауи технологиялары»
**Мақсаты:** MongoDB негізінде нақты мәселені шешетін ақпараттық жүйені жобалау және әзірлеу.

ServiceHub — қызмет көрсетуге өтінім беру жүйесі: клиент өтінім қалдырады, маман қабылдап орындайды, клиент жұмысты бағалайды.

## Мүмкіндіктер
| Талап (кестеден) | Іске асырылуы |
|---|---|
| Қызмет түрлеріне өтінім | Клиент қызмет түрін таңдап, өтінім жібереді |
| Клиенттер мен мамандар | Тіркелу формасы: рөл (клиент / маман), ФИО, email, телефон, қала, құпиясөз; маманға — қызмет түрлері, тәжірибе |
| Өтінімнің статусы | Жаңа → Қабылданды → Орындалуда → Орындалды / Бас тартылды, тарихы сақталады |
| Бағалау және кері байланыс | 1–5 жұлдыз + пікір, маманның орташа рейтингі aggregation арқылы есептеледі |

## Технологиялар
- **Backend:** Node.js, Express
- **Дерекқор:** MongoDB + Mongoose
- **Frontend:** HTML, CSS, JavaScript
- **Қауіпсіздік:** құпиясөз bcrypt арқылы хэштеледі, сессия — JWT (httpOnly cookie)

## Іске қосу
1. [Node.js](https://nodejs.org) (18+) және MongoDB орнатыңыз — жергілікті [MongoDB Community](https://www.mongodb.com/try/download/community) немесе тегін [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Терминалда:
   ```bash
   cd servicehub
   npm install
   cp .env.example .env     # .env ішінде MONGODB_URI мен JWT_SECRET орнатыңыз
   npm run seed             # қызмет түрлері + демо пайдаланушылар
   npm start
   ```
3. Браузерде: http://localhost:3000
   Демо аккаунттар: `client@demo.kz` / `master@demo.kz`, құпиясөз `123456`.

## Дерекқор құрылымы (4 коллекция)
```
users     { fullName, email (unique), phone, password(hash), role: client|specialist|admin, city,
            specialistInfo: { services:[ObjectId→services], experienceYears, about, ratingAvg, ratingCount } }
services  { name (unique), icon, description, basePrice }
requests  { client→users, specialist→users, service→services, title, description, address,
            preferredDate, status, history:[{status, by, at, note}], reviewed }
reviews   { request→requests (unique), client→users, specialist→users, rating 1..5, comment }
```
- **Embedded** құжаттар: `specialistInfo`, `history`
- **Reference** (сілтеме): `client`, `specialist`, `service`
- **Индекстер:** `users.email` (unique), `requests {status, service}`, `requests {client, createdAt}`, `reviews.request` (unique)

## API
| Әдіс | Жол | Сипаттама |
|---|---|---|
| POST | `/api/auth/register` | Тіркелу |
| POST | `/api/auth/login` | Кіру |
| POST | `/api/auth/logout` | Шығу |
| GET | `/api/auth/me` | Ағымдағы пайдаланушы |
| GET | `/api/services` | Қызмет түрлері |
| GET | `/api/services/specialists?service=` | Мамандар рейтинг бойынша |
| POST | `/api/requests` | Өтінім жасау (клиент) |
| GET | `/api/requests/my?status=` | Менің өтінімдерім |
| GET | `/api/requests/available` | Жаңа өтінімдер (маман) |
| PATCH | `/api/requests/:id/status` | Статусты өзгерту |
| POST | `/api/requests/:id/review` | Бағалау (клиент) |
| GET | `/api/stats` | Статистика (aggregation) |

## Қорғауға арналған MongoDB сұраулары (mongosh)
```js
use servicehub

// Барлық мамандар, рейтинг бойынша сұрыпталған
db.users.find({ role: "specialist" }, { fullName: 1, "specialistInfo.ratingAvg": 1 }).sort({ "specialistInfo.ratingAvg": -1 })

// Статус бойынша өтінімдер саны
db.requests.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }])

// Ең сұранысқа ие қызметтер ($lookup = JOIN)
db.requests.aggregate([
  { $group: { _id: "$service", count: { $sum: 1 } } },
  { $lookup: { from: "services", localField: "_id", foreignField: "_id", as: "s" } },
  { $unwind: "$s" }, { $project: { _id: 0, name: "$s.name", count: 1 } }, { $sort: { count: -1 } }
])

// Әр маманның орташа бағасы
db.reviews.aggregate([{ $group: { _id: "$specialist", avg: { $avg: "$rating" }, n: { $sum: 1 } } }])

// Өтінім статусын жаңарту + тарихқа жазу
db.requests.updateOne({ status: "new" }, { $set: { status: "cancelled" }, $push: { history: { status: "cancelled", at: new Date() } } })
```

## Құрамы
1. Рамазанов Али Алтаевич
2. Марқабаев Заманбек Дінмұхамбетович
3. Тұрсын Аян Айдарұлы
4. Каримжан Мұрагер
