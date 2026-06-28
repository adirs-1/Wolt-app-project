# Login & Registration

This page documents the authentication flows — registration, login, guest access, and logout.

---

## Registration

New users register through the **Register screen**, accessible from the login screen.

### Fields

| Field | Required | Validation |
|-------|----------|-----------|
| Full Name | Yes | Non-empty |
| Email | Yes | Valid email format |
| Password | Yes | Min 8 characters, must include letters and numbers |
| Confirm Password | Yes | Must match password |
| Phone | Yes | Israeli format: `05XXXXXXXX` or `05X-XXXXXXX` |
| Account Type | Yes | `Regular User` or `Restaurant Owner` |
| Profile Image | No | Selected from device gallery |
| Location (Lat/Lng) | No | Pre-filled with Tel Aviv center (32.0853, 34.7818) |

### Flow

1. User fills in all required fields
2. Client validates all inputs before sending — red error messages appear under invalid fields
3. On valid submit → `POST /api/users` is called
4. Server validates again and creates the user in MongoDB
5. Server returns a JWT token — the user is automatically logged in
6. App navigates to the Home screen

### Validation Examples

- Leaving a required field empty shows a red asterisk error
- Entering a password shorter than 8 characters: `"Password must be at least 8 characters"`
- Entering a mismatched password: `"Passwords do not match"`
- Entering an invalid phone: `"Invalid phone number"`
- Entering a duplicate email: `"Email already in use"`

> ### Registration screen with filled fields first section:
![Search Page](../data/mobiledata/register_screen_filled1.png)
> ### Registration screen with filled fields second section:
![Search Page](../data/mobiledata/register_screen_filled2.png)

### Validation errors displayed on invalid input
> ### Registration screen with invalid mail field:
![Search Page](../data/mobiledata/register_screen_invalid_mail.png)
> ### Registration screen with invalid password field:
![Search Page](../data/mobiledata/register_screen_invalid_password.png)
> ### Registration screen with invalid phone field:
![Search Page](../data/mobiledata/register_screen_invalid_phone.png)

---

## Login

Returning users log in through the **Login screen** (the app's entry point).

### Fields

| Field | Required |
|-------|----------|
| Email | Yes |
| Password | Yes |

### Flow

1. User enters email and password
2. Client sends `POST /api/tokens` with credentials
3. Server validates and returns a JWT token
4. Token is saved to device storage (AsyncStorage)
5. App decodes the token to extract user identity and role
6. App navigates directly to the Home screen — no success popup

### Error Handling

- Wrong email or password: `"Invalid email or password"` displayed inline
- Empty fields: prevented from submitting

> Login screen:
> ![Search Page](../data/mobiledata/login_screen.png)
> Login error message - wrong username:
![Search Page](../data/mobiledata/login_error1.png)
> Login error message - wrong password:
![Search Page](../data/mobiledata/login_error2.png)

---

## Guest Access

Users can browse the app without logging in by tapping **"Wolt"** logo in the login screen or the registeration screen.

### Guest Capabilities

| Feature | Guest | Logged In |
|---------|-------|-----------|
| Browse restaurants | ✅ | ✅ |
| Search | ✅ | ✅ |
| View menu | ✅ | ✅ |
| Add to cart | ✅ | ✅ |
| Place order | ❌ (prompts login) | ✅ |
| View order history | ❌ | ✅ |
| Edit profile | ❌ | ✅ |
| Manage restaurants | ❌ | ✅ (owners only) |

---

## Session Persistence

After logging in, the JWT token is stored on the device. The next time the app launches:

1. App reads the token from AsyncStorage on startup
2. Token is decoded and validated
3. If valid → user is restored to their session automatically
4. If expired or invalid → token is cleared and user is sent to the login screen

JWT tokens expire after **24 hours**.

---

## Logout

Logout is available from the **Account tab**.

1. User taps the **"Log Out"** button
2. A confirmation modal appears: `"Are you sure you want to log out?"`
3. On confirm → JWT token is cleared from device storage, AuthContext resets
4. App navigates to the Login screen

> Logout confirmation modal
![Search Page](../data/mobiledata/log_out.png)

---

## User Roles

The app supports two account types set at registration:

| Role | Capabilities |
|------|-------------|
| `regular` | Browse, order, manage own profile |
| `owner` | All regular features + create/edit/delete restaurants and menu items |

The role is encoded in the JWT and determines what UI elements are shown (e.g., the "My Restaurants" link and edit/delete buttons on restaurant cards are only visible to owners).
