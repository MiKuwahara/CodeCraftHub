# User Management Service with Generative AI Integration

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js) 
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express)

**Final Project — IBM Generative AI: Elevate Your Software Development Career**

This project is a **User Management Service** built with Node.js, Express, and MongoDB. It demonstrates how **Generative AI can assist software engineers** in designing, structuring, and documenting backend systems, also known as **Vibe Coding**.

---

## 🔹 Key Features

- **User Registration & Login**
  - Secure password hashing with bcrypt
  - JWT-based authentication for protected routes  

- **Role-Based Access Control**
  - Roles: `student`, `instructor`, `admin`  
  - Easily extendable  

- **Clean Project Architecture**
  - Modular folder structure (`controllers`, `routes`, `models`, `config`, `middleware`)  
  - Centralized error handling and server setup  

- **Generative AI Integration**
  - AI-assisted code generation for structure, controllers, routes, and documentation  
  - Demonstrates Vibe Coding for efficient, maintainable backend development  

- **Security Best Practices**
  - Password hashing, JWT authentication, and secure error handling  

---

## 🔹 Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Auth | bcrypt, JWT |
| Environment Management | dotenv |
| Middleware | CORS, body-parser |
| Testing Tools | Postman, curl |
| AI Assistance | ChatGPT |
| Containerization | Docker |

---



## 🔹 Installation
### 1. Clone the repository
Click the "Code" (green) button and copy the HTTPS URL. Then navigate to your terminal and type the following, replacing the URL with your copied one.

```sh
$ git clone https://github.com/<"username">/<"repo-name">.git
```

### 2. Navigate to the project directory

```sh
$ cd <repo-name>
```


### 3. Create .env file in the root (project) with the following info 
```
PORT = 5000
MONGO_URI = <your-mongodb-connection-string>
JWT_SECRET = <your-secret-key>
```
### 4. Build and start containers

```sh
$ docker-compose build
$ docker-compose up
```

This will start the server on port 5000 as well as connect to MongoDB. Now, you can test your API endpoints.
### 5. Stop the containers
Open another terminal and type the following command:
```sh
$ docker-compose down
```

---

## 🔹 API Endpoints
| Endpoint              | Method | Description                                                |
| --------------------- | ------ | ---------------------------------------------------------- |
| `/api/users/register` | POST   | Register a new user                                        |
| `/api/users/login`    | POST   | Login and receive JWT token                                |
| `/api/users/profile`  | GET    | **Protected route** — requires JWT in Authorization header |

---

## 🔹 Example CURL request for registration
curl -X POST \
-H "Content-Type: application/json" \
-d '{"username": "john_smith", "email": "john@example.com", "password": "password1234!"}' \
http://localhost:5000/api/users/register

---

## 🔹 How Generative AI Was Used
- **Project Scaffolding**: Suggested optimal folder structure and modular design
- **Code Generation**: Assisted in controllers, routes, middleware, and error handling
- **Documentation**: Generated inline comments
- **Problem Solving**: Helped troubleshoot MongoDB connection, JWT, and Postman testing

This demonstrates “Vibe Coding” — using AI to accelerate development while maintaining maintainability and best practices.

---

## 🔹 Best Practices Incorporated
- Secure password storage with bcrypt
- JWT-based authentication and protected routes
- Centralized error handling
- Modular architecture (controllers, routes, models, middleware)
- Environment variable management for sensitive credentials
- Clear code readability and documentation

---

## 🔹 Future Improvements
- Add role-based access checks for protected routes
- Implement refresh tokens for longer session management
- Integrate automated tests (unit and integration)
- Expand AI-assisted code generation for frontend integration


---

## 🔹 Author
**Michelle Kuwahara** <br>
IBM Generative AI: Elevate Your Software Development Career
- Demonstrated practical use of **Generative AI in software development**
- Focused on **Vibe Coding**, backend architecture, and security best practices

---

## 🔹 License
This project is for **educational and portfolio purposes.**

