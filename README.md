# Stripe Integration Demo

This is a demonstration project designed to illustrate the integration of Stripe for processing payments in a modern web application.

## Architecture

The application is divided into two main parts:

*   **Frontend:** A React application that provides the user interface for selecting products and making payments.
*   **Backend:** A Node.js and Express application that handles payment processing with Stripe.

## Prerequisites

Before you begin, ensure you have the following installed:

*   [Node.js](https://nodejs.org/)
*   [Stripe CLI](https://stripe.com/docs/stripe-cli)

## Setup and Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    ```

2.  **Install backend dependencies:**
    ```bash
    cd backend
    npm install
    ```

3.  **Install frontend dependencies:**
    ```bash
    cd ../frontend
    npm install
    ```

4.  **Set up environment variables:**

    *   Navigate to the `backend` directory.
    *   Create a `.env` file by copying the `.env.example` file.
    *   Update the `.env` file with your Stripe secret keys.

    #### Getting your Stripe API Keys

    1.  Go to the [Stripe Dashboard](https://dashboard.stripe.com/).
    2.  If you don't have an account, you'll need to create one.
    3.  Once you are logged in, you will find your API keys in the "Developers" section.
    4.  You will need two keys:
        *   **Secret key:** This is the `SECRET_KEY` in your `.env` file.
    5.  Copy these keys and paste them into your `.env` file.

5.  **Set up Stripe Webhook:**

    To test the integration locally, you need to use the Stripe CLI to forward webhook events to your local server.

    1.  **Log in to the Stripe CLI:**
        ```bash
        stripe login
        ```

        Press enter, in the browser give click in `Give access`

        ![Give access](stripe_login.png)

    2.  **Forward webhook events to your local server:**
        ```bash
        stripe listen --forward-to localhost:4000/api/webhook
        ```
    3.  The command will output a **webhook signing secret** (it starts with `whsec_`).
    4.  Copy this secret and add it to your `.env` file in the `backend` directory as `STRIPE_WEBHOOK_SECRET`. This is crucial for verifying that the webhook events are coming from Stripe.

## Running the Application

1.  **Start the backend server:**
    ```bash
    cd backend
    npm start
    ```

2.  **Start the frontend application:**
    ```bash
    cd ../frontend
    npm run dev
    ```

The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:4000`.

![terminal](terminal.png)