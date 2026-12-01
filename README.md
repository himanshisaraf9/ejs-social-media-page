# EJS Social Media Page

A Quora-inspired social media posts application built using **Node.js, Express.js, EJS, and RESTful routing**.

## About the Project

This project is a simple social media application where users can create, view, edit, and delete posts.

The main focus of this project was to understand and implement **RESTful APIs and CRUD operations** using Express.js. It also helped me understand how server-side rendering works with EJS and how HTTP methods are used to perform different operations on resources.

Posts are currently stored in an in-memory array.

## Features

- View all available posts on the homepage.
- Create new posts with a username and content.
- View individual posts.
- Edit existing post content.
- Delete posts.
- Generate unique IDs for every post using UUID.
- Validate form inputs and display error messages.
- Use RESTful routes to handle different post operations.
- Responsive user interface.

## How the Application Works

The application follows a simple client-server architecture.

1. **User interaction:** A user visits the application and performs an action, such as creating or viewing a post.
2. **Express routing:** The request reaches the appropriate Express route based on its URL and HTTP method.
3. **Data handling:** The server processes the request and performs the required operation on the posts array.
4. **EJS rendering:** Express passes the required data to the relevant EJS template.
5. **Response:** EJS generates HTML dynamically, which is sent back to the browser.

## RESTful Routing

The application follows RESTful routing conventions, where different HTTP methods are used to perform operations on the same resource.

| HTTP Method | Route | Description |
|---|---|---|
| GET | `/posts` | Display all posts |
| GET | `/posts/new` | Display the form to create a post |
| POST | `/posts` | Create a new post |
| GET | `/posts/:id` | Display an individual post |
| GET | `/posts/:id/edit` | Display the edit form |
| PATCH | `/posts/:id` | Update an existing post |
| DELETE | `/posts/:id` | Delete a post |

### Handling PATCH and DELETE Requests

HTML forms natively support only GET and POST methods. To implement RESTful PATCH and DELETE routes, this project uses the `method-override` package.

It allows forms to send POST requests with a special `_method` query parameter, which Express then interprets as PATCH or DELETE.

## Implementation Details

### 1. Express.js
Used to create the server, define routes, handle HTTP requests, and manage application logic.

### 2. EJS (Embedded JavaScript)
Used as the templating engine to dynamically render HTML pages using data passed from the server.

### 3. UUID
Used to generate unique identifiers for posts, allowing individual posts to be accessed and modified using their IDs.

### 4. Method Override
Used to support PATCH and DELETE requests through HTML forms.

### 5. Input Validation
The application checks for empty usernames and post content before creating a post. It also prevents updating a post with empty content.

## Project Structure

```text
ejs-social-media-page/
│
├── public/
│   └── style.css
│
├── views/
│   ├── index.ejs
│   ├── new.ejs
│   ├── show.ejs
│   └── edit.ejs
│
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Tech Stack

- **Runtime:** Node.js
- **Backend:** Express.js
- **Templating Engine:** EJS
- **Frontend:** HTML, CSS
- **Packages:** UUID, Method Override

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed on your system.

### Installation

1. Clone the repository:

```bash
git clone https://github.com/himanshisaraf9/ejs-social-media-page.git
```

2. Navigate to the project directory:

```bash
cd ejs-social-media-page
```

3. Install the dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the application in your browser:

```text
http://localhost:8080/posts
```

## Current Limitations

- Posts are stored in an in-memory array rather than a database.
- All posts are reset whenever the server restarts.
- User authentication and authorization are not implemented.

## Learning Outcomes

Through this project, I gained practical experience with Express.js routing, RESTful API conventions, CRUD operations, dynamic server-side rendering using EJS, form handling, middleware, and request validation.

This project is part of my journey towards understanding backend development and building full-stack web applications.