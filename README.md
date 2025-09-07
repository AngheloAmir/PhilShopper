# 🛒 Simple Shopping App  

A lightweight shopping app built with **Expo**, **Drizzle ORM**, **Gluestack UI**, and **Supabase**.  
This project demonstrates a modern mobile-first stack for building scalable, type-safe, and visually polished applications.  

---

## 🚀 Features  

- 📱 **Expo (React Native)** – Cross-platform mobile development.  
- 🎨 **Gluestack UI** – Accessible and responsive UI components.  
- 🗄️ **Supabase** – Backend-as-a-service with authentication, database, and storage.  
- 🛢️ **Drizzle ORM** – Type-safe database queries with migrations.  
- 🔐 Authentication – User sign-up/login with Supabase Auth.  
- 🛍️ Shopping Flow – Add products to cart, view details, and checkout.  

---

## 📂 Project Structure  

```
???
```

---

## 🛠️ Tech Stack  

- **Frontend:** Expo (React Native, TypeScript)  
- **UI:** Gluestack UI  
- **Backend:** Supabase (Postgres, Auth, Storage)  
- **ORM:** Drizzle ORM  

---

## ⚙️ Setup  

### 1. Clone the repository  
```
git clone https://github.com/your-username/shopping-app.git
cd shopping-app
```

### 2. Install dependencies  
```
npm install
# or
yarn install
```

### 3. Configure environment variables  
Create a **.env** file in the project root:  

```
EXPO_PUBLIC_SUPABASE_URL=your-supabase-url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 4. Run database migrations  
```
npx drizzle-kit generate
npx drizzle-kit push
```

### 5. Start the app  
```
npx expo start
```

---

## 📸 Screenshots (Optional)  
_Add screenshots of your app here once available._  

---

## 🧑‍💻 Development Notes  

- This app uses **Supabase** for authentication and storing product/cart data.  
- **Drizzle ORM** ensures type safety and easier migrations.  
- **Gluestack UI** provides a consistent design system out of the box.  

---

## 📜 License  

MIT License © 2025  
