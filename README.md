Dưới đây là phiên bản **README.md** được viết lại hoàn toàn phù hợp cho dự án **Chatbox Du Lịch Việt Nam** (Travel Assistant Chatbot), thay thế nội dung cũ của dự án e-commerce 👇

---

# 🧭 Travel-Tourism Chatbox

Ứng dụng **Trợ lý ảo du lịch Việt Nam** sử dụng công nghệ **AI Agent + RAG (Retrieval-Augmented Generation)** giúp người dùng **lên kế hoạch du lịch thông minh**, **tra cứu địa điểm**, và **tư vấn hành trình cá nhân hóa** cho 3 thành phố lớn:
🇻🇳 **TP. Hồ Chí Minh – Đà Nẵng – Hà Nội**

---

## 🚀 Giới thiệu

Dự án xây dựng một **AI Chatbox** có khả năng:

- Hiểu câu hỏi người dùng về **ẩm thực, địa điểm, khách sạn, lễ hội, phương tiện di chuyển...**
- Lấy dữ liệu từ **cơ sở tri thức du lịch Việt Nam** (PDF, website, tài liệu hướng dẫn)
- Phân tích ngữ cảnh và gợi ý **lịch trình du lịch hợp lý theo thời tiết, sở thích và ngân sách**
- Hiển thị kết quả **gọn gàng, trực quan** với bản đồ, ảnh và kế hoạch từng ngày

---

## 🧠 Công nghệ sử dụng

| Thành phần       | Công nghệ                                                                         |
| ---------------- | --------------------------------------------------------------------------------- |
| Frontend         | **Next.js 14**, **React**, **Tailwind CSS**, **shadcn/ui**, **Lucide Icons**      |
| Backend          | **FastAPI (Python)**                                                              |
| AI & NLP         | **LangChain**, **RAG Pipeline**, **SentenceTransformers**, **Flashrank Reranker** |
| Database         | **MongoDB Atlas**                                                                 |
| Vector Store     | **Pinecone**                                                                      |
| Caching          | **Redis**                                                                         |
| Containerization | **Docker & Docker Compose**                                                       |
| Deployment       | **Vercel (Frontend)** + **Render / Railway (Backend)**                            |

---

## 🧩 Tính năng chính

### 🗺️ Trò chuyện & Gợi ý du lịch

- Chat trực tiếp với trợ lý AI để hỏi về địa điểm, món ăn, khách sạn, phương tiện di chuyển.
- AI hiểu tiếng Việt tự nhiên và phản hồi bằng văn phong thân thiện, chính xác.

### 🧳 Lên lịch trình tự động

- AI gợi ý lịch trình chi tiết (ngày 1–n), bao gồm:
  - Địa điểm nổi bật
  - Gợi ý món ăn đặc sản
  - Khách sạn phù hợp
  - Phương tiện di chuyển
  - Dự báo thời tiết

### ☁️ Lưu & xem lại kế hoạch

- Người dùng có thể lưu hành trình (trip) vào hệ thống để xem lại hoặc chia sẻ.

### 🌤️ Tích hợp dữ liệu thời tiết thực tế

- Tự động lấy **dữ liệu thời tiết** của từng thành phố để điều chỉnh lịch trình.

### 🧠 Multi-Agent & RAG

- Hệ thống nhiều tác nhân (multi-agent):
  1. **RAG Tool** – Tìm kiếm thông tin liên quan.
  2. **Weather Tool** – Lấy dữ liệu thời tiết.
  3. **Summarization Tool** – Tóm tắt kết quả.
  4. **Schedule Tool** – Tạo và lưu lịch trình vào MongoDB.

---

## 🏗️ Cấu trúc thư mục

```
📦 travel-chatbox
├── app/                  # Next.js App Router
│   ├── chat/             # Trang chat chính
│   ├── plan/             # Trang lịch trình
│   ├── components/       # Các component UI
│   └── layout.tsx        # Layout tổng thể
├── public/               # Ảnh & icon
├── backend/              # API FastAPI (Python)
│   ├── services/         # Các service (RAG, weather, schedule)
│   ├── main.py           # Entry chính
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## ⚡ Cài đặt & chạy dự án

### 1️⃣ Clone repo

```bash
git clone https://github.com/your-username/travel-chatbox.git
cd travel-chatbox
```

### 2️⃣ Cài dependencies

```bash
npm install
```

### 3️⃣ Chạy frontend (Next.js)

```bash
npm run dev
```

Truy cập **[http://localhost:3000](http://localhost:3000)**

### 4️⃣ Chạy backend (FastAPI)

```bash
cd backend
uvicorn main:app --reload --port 3000
```

---

## 🧠 Demo Flow

```text
User: Tôi muốn đi Đà Nẵng 3 ngày, gợi ý giúp tôi hành trình.
↓
AI Agent:
  • Gọi rag_tool → lấy dữ liệu ẩm thực, địa điểm, khách sạn, phương tiện.
  • Gọi weather_tool → lấy dự báo thời tiết.
  • Gọi summarization_tool → tóm tắt lịch trình.
  • Gọi schedule_tool → lưu lịch trình vào MongoDB.
↓
Final Answer: Gợi ý chi tiết lịch trình 3 ngày.
```

---

## 📚 Hệ thống API chính

| Endpoint       | Mô tả                                             |
| -------------- | ------------------------------------------------- |
| `POST /ask`    | Gửi câu hỏi người dùng → trả về câu trả lời từ AI |
| `GET /plans`   | Lấy danh sách kế hoạch đã lưu                     |
| `POST /plans`  | Lưu kế hoạch du lịch mới                          |
| `GET /weather` | Lấy thông tin thời tiết theo thành phố            |

---

## 🌍 Triển khai

| Thành phần   | Nền tảng                                                      |
| ------------ | ------------------------------------------------------------- |
| Frontend     | [Vercel](https://vercel.com)                                  |
| Backend      | [Render](https://render.com) / [Railway](https://railway.app) |
| Database     | [MongoDB Atlas](https://www.mongodb.com/atlas)                |
| Vector Store | [Pinecone](https://www.pinecone.io)                           |

---

## 👨‍💻 Tác giả

**Đặng Nhật Toàn**
📧 Email: [nhattoan664t@gmail.com](mailto:nhattoan664t@gmail.com)
🌐 GitHub: [github.com/toandn](https://github.com/toandn)
🏫 Trường: **TDTU – Khoa Công nghệ Thông tin**
