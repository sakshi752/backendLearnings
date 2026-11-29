# Cookies in Backend Development

## 1. What are Cookies?

Cookies are small pieces of data that a website stores in the user's browser. The browser sends applicable cookies back to the server with future requests.

Cookies are commonly used for:
- Authentication
- Session management
- Remembering user preferences
- Tracking user activity

## 2. Why do we need Cookies?

HTTP is **stateless**. This means the server does not automatically remember previous requests.

Example: Imagine a user logs in to our Blogify application.

1. User enters email and password.
2. Backend verifies the credentials.
3. User successfully logs in.
4. User requests their dashboard.

Now, how does the backend know that the user is already logged in?

Cookies help the browser carry information between requests.

## 3. How do Cookies Work?

1. User logs in and sends credentials.
2. Backend verifies the credentials.
3. Backend creates an authentication token or session identifier.
4. Server sends a cookie in its response.
5. Browser stores the cookie.
6. Browser automatically sends the cookie with future matching requests.
7. Backend reads and verifies the cookie to identify the user.

## 4. Cookie-related HTTP Headers

### A. Set-Cookie

The server uses the `Set-Cookie` response header to ask the browser to store a cookie.

Example:

```http
Set-Cookie: username=sakshi
```

### B. Cookie

The browser uses the `Cookie` request header to send stored cookies back to the server.

Example:

```http
Cookie: username=sakshi
```

| Header | Purpose |
|---|---|
| Set-Cookie | Server sends cookie to browser |
| Cookie | Browser sends cookie to server |

## 5. Using Cookies in Express

Express provides `res.cookie()` to set a cookie.

### A. Set a Cookie

```js
app.get("/login", (req, res) => {
    res.cookie("username", "sakshi");
    res.send("Cookie created");
});
```

Here:
- `username` = Cookie name
- `sakshi` = Cookie value

### B. Read Cookies

First install cookie-parser:

```bash
npm install cookie-parser
```

Configure it:

```js
import cookieParser from "cookie-parser";

app.use(cookieParser());
```

Now access cookies:

```js
app.get("/profile", (req, res) => {
    console.log(req.cookies);
    res.send("Profile page");
});
```

To access a specific cookie:

```js
const username = req.cookies.username;
```

**Note:** Register `cookieParser()` before the routes that need to read cookies.

## 6. Important Cookie Properties

| Property | Purpose |
|---|---|
| httpOnly | Prevents JavaScript from reading the cookie |
| secure | Sends cookie only over HTTPS |
| maxAge | Sets cookie lifetime in milliseconds |
| expires | Sets cookie expiration date |
| sameSite | Controls cross-site cookie sending |
| path | Controls URL paths for which cookie is sent |
| domain | Controls which domain can receive the cookie |

### Example:

```js
res.cookie("accessToken", token, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000
});
```

Here:
- `httpOnly: true` prevents browser-side JavaScript from reading the cookie.
- `secure: true` restricts cookie transmission to HTTPS.
- `sameSite: "strict"` restricts cross-site cookie sending.
- `maxAge` sets the cookie lifetime to 24 hours.

## 7. Cookies vs JWT

These concepts are related, but they are NOT the same.

**JWT (JSON Web Token):**
- A token format used to carry claims and verify identity.

**Cookie:**
- A browser storage and transport mechanism for sending data with requests.

A JWT can be stored inside an HTTP-only cookie.

Example:

```js
res.cookie("accessToken", token, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000
});
```

The browser stores the cookie and automatically sends it with applicable requests.

The backend must still verify the JWT before trusting it.

**Important:** Cookie-based authentication also requires appropriate CSRF protection and correct cookie/CORS configuration, especially when frontend and backend are on different origins.

## 8. Quick Revision Notes

- Cookies are small pieces of data stored by the browser.
- Server sends cookies using the `Set-Cookie` response header.
- Browser sends stored cookies using the `Cookie` request header.
- Cookies help with authentication and session management.
- Express uses `res.cookie()` to set cookies.
- `cookie-parser` helps read cookies using `req.cookies`.
- `httpOnly` prevents JavaScript from reading a cookie.
- `secure` restricts cookie transmission to HTTPS.
- JWT is a token format; a cookie is a way to store and send data.

## 9. Interview / Practice Questions

1. What are cookies?
2. Why do we need cookies?
3. What does it mean that HTTP is stateless?
4. What is the difference between `Set-Cookie` and `Cookie`?
5. How do you create cookies in Express?
6. What is cookie-parser?
7. What is the purpose of `httpOnly`?
8. What is the purpose of `secure`?
9. What is the difference between cookies and JWT?
10. Can we store JWT inside cookies?

---

**Remember:** A cookie is a way for the browser to remember information and send it back to the backend across requests.