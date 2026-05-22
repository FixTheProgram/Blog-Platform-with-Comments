BlogSpace Platform
A full-stack, lightweight content management and interaction engine. This application utilizes a stateful, session-based authentication flow (no JWTs) combined with automatic database schema generation and clean bi-directional Jackson relationship boundaries.

🛠️ Stack Configuration & Architecture
Backend: Java 17 / Spring Boot 3.x REST API (com.blogpage.app)

Database: MySQL 8.x with Hibernate JPA Object-Relational Mapping

Frontend: React 18 / Vite SPA (Strict .jsx structural formatting)

Security: Traditional stateful server-managed HTTP Session tracking (JSESSIONID cookie)

📂 Project File Structure
Plaintext
├── backend-blog
│   ├── src/main/java/com/blogpage/app
│   │   ├── controller/      # API Route Gateways (AuthController, PostController, CommentController)
│   │   ├── entity/          # Database Schema Formats (User, Post, Comment)
│   │   ├── repository/      # Spring Data JPA Connectors (UserRepository, PostRepository, CommentRepository)
│   │   ├── service/         # Isolated Business Logic Layer (UserService, PostService, CommentService)
│   │   └── BlogApplication.java
│   └── src/main/resources/application.properties
│
└── frontend-blog
    ├── src
    │   ├── context/         # Central State Engines (AppContext.jsx)
    │   ├── service/         # Client Connection Hubs (api.js - Axios config)
    │   ├── components/      # UI View Modules (AuthForm.jsx, BlogFeed.jsx)
    │   ├── App.jsx          # Application Layout Root
    │   └── main.jsx         # Vite Engine Bootstrapper
    ├── vite.config.js
    └── package.json
🚀 Local Installation & Setup
1. Database Initialization
Before launching the backend, make sure you have a local instance of MySQL running. You do not need to create tables manually; Hibernate handles this automatically if the base schema target exists.

⚠️ CRITICAL CONFIGURATION STEP:
Open backend-blog/src/main/resources/application.properties and change the MySQL password property to match your local database instance password before launching.

Properties
# Open src/main/resources/application.properties
spring.datasource.username=root
spring.datasource.password=YOUR_LOCAL_MYSQL_PASSWORD_HERE  <--- CHANGE THIS VALUE!
2. Run the Spring Boot Backend
Navigate into your backend directory from your terminal workspace and launch the application using Maven:

Bash
cd backend-blog
mvn clean spring-boot:run
The server will initialize on port 8080. Hibernate will dynamically parse your entity schemas and verify or construct the users, posts, and comments tables within your local database.

3. Run the React Frontend SPA
Open a separate terminal window and navigate to your frontend directory workspace:

Bash
cd frontend-blog
If this is your first time initializing the workspace, install the necessary dependencies:

Bash
npm install
Launch the local Vite development web server:

Bash
npm run dev
The client development engine will start, typically exposing the application preview page at http://localhost:5173.

🔒 Session & Security Management Guidelines
Cookie Authentication Handshake: The frontend communicates with the server via an Axios instance pre-configured with withCredentials: true. This ensures that cross-origin browser rules preserve and automatically pass the server-generated JSESSIONID cookie back and forth.

Bidirectional Object Safety: Standard parent-child relations (Post -> Comment) are structured safely using Jackson's @JsonManagedReference and @JsonBackReference hooks, preventing structural infinite looping errors during payload deliveries.