Base URL : http://localhost:5000/api

1. Register

    Endpoint: POST /auth/register

    Request Body:(JSON)
        {
        "username": "ajith",
        "email": "ajith@example.com",
        "password": "secret123"
        }
    
    Response:
        {
            "message": "User created"
        }

2. Login
    Endpoint: POST /auth/login

    Request Body:(JSON)
        {
            "email": "ajith@example.com",
            "password": "secret123"
        }
    
    Response:
        {
            "token": "eyJhbGci.........IXj4v6lI"
        }

3. Create Books
    Endpoint: POST /books
    Headers: Authorization: Bearer JWT_TOKEN_HERE

    Request Body:(JSON)
        {
            "title": "Clean Code",
            "author": "Robert C. Martin",
            "publishedYear": 2008,
            "genre": "Programming",
            "stock": 5
            }
    
    Response:
        {
            "title": "Clean Code",
            "author": "Robert C. Martin",
            "publishedYear": 2008,
            "genre": "Programming",
            "stock": 5,
            "_id": "69298d9897357792ced99d86",
            "createdAt": "2025-11-28T11:55:04.610Z",
            "updatedAt": "2025-11-28T11:55:04.610Z",
            "__v": 0
        }

4. List Books
    Endpoint: GET /books
    Headers: Authorization: Bearer JWT_TOKEN_HERE

    Response:
        {
            "total": 1,
            "limit": 10,
            "offset": 0,
            "books": [
                {
                    "_id": "69298d9897357792ced99d86",
                    "title": "Clean Code",
                    "author": "Robert C. Martin",
                    "publishedYear": 2008,
                    "genre": "Programming",
                    "stock": 4,
                    "createdAt": "2025-11-28T11:55:04.610Z",
                    "updatedAt": "2025-11-28T11:55:17.347Z",
                    "__v": 0
                }
            ]
        }

5. Checkout Books
    Endpoint: POST /books/:id/checkout
    Headers: Authorization: Bearer JWT_TOKEN_HERE
    
    params id: "69298d9897357792ced99d86"
    Response:
        {
            "_id": "69298d9897357792ced99d86",
            "title": "Clean Code",
            "author": "Robert C. Martin",
            "publishedYear": 2008,
            "genre": "Programming",
            "stock": 4,
            "createdAt": "2025-11-28T11:55:04.610Z",
            "updatedAt": "2025-11-28T11:55:17.347Z",
            "__v": 0
        }