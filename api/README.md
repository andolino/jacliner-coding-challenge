# Coin Collector API

This is a simple Laravel-based API to collect "coins".

## API Endpoints

*   `POST /api/collect`: Accepts a coin.
    *   Headers: `X-Coin-ID: <string>` (unique ID for the coin transaction)
    *   Body: `{ "amount": <integer> }`
    *   Success Response: `200 OK` with `{"status": "OK"}`
    *   Error Response: `422 Unprocessable Entity` if `X-Coin-ID` or `amount` are missing.
*   `GET /api/results`: Returns the sum of all collected coins.
    *   Success Response: `200 OK` with `{"coins": <integer_sum>}`
*   `POST /api/reset`: Resets all coin data.
    *   Success Response: `200 OK` with `{"status": "reset"}`

## Installation

You can set up the project locally or using Docker.

### Local Installation (without Docker)

**Prerequisites:**
*   PHP (version compatible with the project, e.g., ^8.1)
*   Composer
*   A database server (e.g., MySQL, PostgreSQL)
*   A queue driver (e.g., Redis, Database)

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd api
    ```

2.  **Install PHP dependencies**
    ```bash
    composer install
    ```

3.  **Set up environment file**
    Copy the example environment file and generate an application key.
    ```bash
    cp .env.example .env
    php artisan key:generate
    ```

4.  **Configure your `.env` file**
    Update the following variables in your `.env` file with your local database and queue credentials:
    ```ini
    DB_CONNECTION=mysql
    DB_HOST=127.0.0.1
    DB_PORT=3306
    DB_DATABASE=laravel
    DB_USERNAME=root
    DB_PASSWORD=

    QUEUE_CONNECTION=database
    ```

5.  **Run database migrations**
    This will create the `coins` table and any other necessary tables.
    ```bash
    php artisan migrate
    ```

6.  **Run the queue worker**
    The `/api/collect` endpoint dispatches a job to a queue. You need a worker to process these jobs.
    ```bash
    php artisan queue:work
    ```

7.  **Serve the application**
    In a separate terminal, start the local development server.
    ```bash
    php artisan serve
    ```
    The API will be available at `http://127.0.0.1:8000`.

### Docker Installation (with Laravel Sail)

If you have Docker installed, you can use Laravel Sail to get up and running quickly.

1.  **Clone the repository and navigate into it.**

2.  **Run the Sail installation script.** This will pull the necessary Docker images and build your local application container.
    ```bash
    ./vendor/bin/sail up -d
    ```

3.  **Run database migrations.**
    ```bash
    ./vendor/bin/sail artisan migrate
    ```

The application will be available at `http://localhost`. Sail automatically runs a web server, database, and queue worker in their respective containers.

To stop the application containers:
```bash
./vendor/bin/sail down
```