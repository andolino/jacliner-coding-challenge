--- a/home/unknown/Documents/Exam/web/README.md
+++ b/home/unknown/Documents/Exam/web/README.md
@@ -1,83 +1,78 @@
-This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
 # Coin Mining Simulator (Frontend)
 
 This is the frontend for the Coin Mining Simulator, built with Next.js and TypeScript.
 
-## Getting Started
-
-First, run the development server:
-These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.
-
-```bash
-npm run dev
-# or
-yarn dev
-# or
-pnpm dev
-# or
-bun dev
-```
-### Prerequisites
-
-Open http://localhost:3000 with your browser to see the result.
-You need to have Node.js and npm (or yarn) installed on your machine.
-
-You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.
-- Node.js (v18 or later recommended)
-- Yarn (optional)
-
-This project uses `next/font` to automatically optimize and load Geist, a new font family for Vercel.
-### Installation
-
-## Learn More
-1.  **Clone the repository**
-
-To learn more about Next.js, take a look at the following resources:
-    Clone the project to your local machine.
-
-- Next.js Documentation - learn about Next.js features and API.
-- Learn Next.js - an interactive Next.js tutorial.
-2.  **Navigate to the project directory**
-
-You can check out the Next.js GitHub repository - your feedback and contributions are welcome!
-    ```bash
-    cd /path/to/Exam/web
-    ```
-
-## Deploy on Vercel
-3.  **Install dependencies**
-
-The easiest way to deploy your Next.js app is to use the Vercel Platform from the creators of Next.js.
-    Using npm:
-    ```bash
-    npm install
-    ```
-
-Check out our Next.js deployment documentation for more details.
-    Or using yarn:
-    ```bash
-    yarn
-    ```
-
-### Configuration
-
-The application needs to know the URL of the backend API.
-
-1.  Create a file named `.env.local` in the root of the `web` directory.
-2.  Add the following line to the file, replacing the URL with the actual address of your backend API.
-
-    ```
-    NEXT_PUBLIC_API_ROUTE=http://localhost:8000/api
-    ```
-
-### Running the Development Server
-
-Once installation and configuration are complete, you can start the development server.
-
-```bash
-npm run dev
-```
-
-Or with yarn:
-
-```bash
-yarn dev
-```
-
-Open http://localhost:3000 with your browser to see the result.
+## Getting Started
+
+You can run this project either directly on your local machine or using Docker.
+
+### Method 1: Running with Docker (Recommended)
+
+This is the easiest way to get the application running.
+
+#### Prerequisites
+
+- Docker
+- Docker Compose
+
+#### Configuration
+
+The application needs to know the URL of the backend API.
+
+1.  Create a file named `.env.local` in the root of the `web` directory.
+2.  Add the following line to the file, replacing the URL with the actual address of your backend API. This is often the name of the backend service in your `docker-compose.yml` file.
+
+    ```
+    NEXT_PUBLIC_API_ROUTE=http://localhost:8000/api
+    ```
+
+#### Running the Application
+
+1.  Navigate to the root directory of the project (the one containing `docker-compose.yml`).
+2.  Run the following command to build the images and start the containers:
+
+    ```bash
+    docker-compose up --build
+    ```
+
+3.  Open http://localhost:3000 with your browser to see the result.
+
+### Method 2: Running on Local Machine
+
+These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.
+
+#### Prerequisites
+
+- Node.js (v18 or later recommended)
+- Yarn (optional)
+
+#### Installation
+
+1.  **Clone the repository**
+
+    Clone the project to your local machine.
+
+2.  **Navigate to the project directory**
+
+    ```bash
+    cd /path/to/Exam/web
+    ```
+
+3.  **Install dependencies**
+
+    Using npm:
+    ```bash
+    npm install
+    ```
+
+    Or using yarn:
+    ```bash
+    yarn
+    ```
+
+#### Configuration
+
+Follow the same configuration steps as in the Docker method to create and populate the `.env.local` file.
+
+#### Running the Development Server
+
+Once installation and configuration are complete, you can start the development server.
+
+```bash
+npm run dev
+```
+
+Or with yarn:
+
+```bash
+yarn dev
+```
+
+Open http://localhost:3000 with your browser to see the result.