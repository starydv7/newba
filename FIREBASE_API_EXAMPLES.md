# Firebase Authentication API Examples

This document provides examples of how to use the Firebase authentication endpoints in the AMR Sense backend.

## 🔥 Firebase Authentication Flow

### 1. Firebase User Registration

After a user successfully registers with Firebase in your frontend, call this endpoint to create a user in your database.

**Endpoint:** `POST /api/v1/auth/firebase/register`

**Request Body:**
```json
{
  "firebaseUid": "firebase_user_id_from_firebase_auth",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "role": "user",
  "emailVerified": true,
  "phoneVerified": false
}
```

**Response:**
```json
{
  "message": "Firebase user registered successfully",
  "user": {
    "id": 1,
    "firebaseUid": "firebase_user_id_from_firebase_auth",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "user",
    "status": "active",
    "emailVerified": true,
    "phoneVerified": false
  },
  "tokens": {
    "accessToken": "jwt_access_token_here",
    "refreshToken": "jwt_refresh_token_here",
    "expiresIn": "24h"
  }
}
```

### 2. Firebase User Login

When a user logs in with Firebase, call this endpoint to get JWT tokens for your backend API.

**Endpoint:** `POST /api/v1/auth/firebase/login`

**Request Body:**
```json
{
  "firebaseUid": "firebase_user_id_from_firebase_auth"
}
```

**Response:**
```json
{
  "message": "Firebase login successful",
  "user": {
    "id": 1,
    "firebaseUid": "firebase_user_id_from_firebase_auth",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "user",
    "lastLogin": "2024-01-15T10:30:00Z"
  },
  "tokens": {
    "accessToken": "jwt_access_token_here",
    "refreshToken": "jwt_refresh_token_here",
    "expiresIn": "24h"
  }
}
```

### 3. Get Firebase User Profile

Get user profile information using Firebase UID.

**Endpoint:** `GET /api/v1/auth/firebase/profile/:firebaseUid`

**Headers:**
```
Authorization: Bearer <jwt_access_token>
```

**Response:**
```json
{
  "user": {
    "id": 1,
    "firebaseUid": "firebase_user_id_from_firebase_auth",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1234567890",
    "role": "user",
    "status": "active",
    "emailVerified": true,
    "phoneVerified": false,
    "lastLogin": "2024-01-15T10:30:00Z",
    "createdAt": "2024-01-10T09:00:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

### 4. Update Firebase User Profile

Update user profile information.

**Endpoint:** `PUT /api/v1/auth/firebase/profile/:firebaseUid`

**Headers:**
```
Authorization: Bearer <jwt_access_token>
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "phone": "+1234567890",
  "emailVerified": true,
  "phoneVerified": true
}
```

**Response:**
```json
{
  "message": "Firebase user profile updated successfully",
  "user": {
    "id": 1,
    "firebaseUid": "firebase_user_id_from_firebase_auth",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Smith",
    "phone": "+1234567890",
    "role": "user",
    "status": "active",
    "emailVerified": true,
    "phoneVerified": true,
    "updatedAt": "2024-01-15T11:00:00Z"
  }
}
```

## 🔧 Frontend Integration Examples

### React/JavaScript Example

```javascript
// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

const firebaseConfig = {
  // Your Firebase config
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Register user with Firebase and backend
const registerUser = async (email, password, userData) => {
  try {
    // 1. Register with Firebase
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;

    // 2. Register with your backend
    const response = await fetch('/api/v1/auth/firebase/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        firebaseUid: firebaseUser.uid,
        email: email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        role: 'user',
        emailVerified: firebaseUser.emailVerified,
        phoneVerified: false
      })
    });

    const data = await response.json();
    
    if (response.ok) {
      // Store JWT tokens
      localStorage.setItem('accessToken', data.tokens.accessToken);
      localStorage.setItem('refreshToken', data.tokens.refreshToken);
      
      return data;
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

// Login user with Firebase and backend
const loginUser = async (email, password) => {
  try {
    // 1. Login with Firebase
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;

    // 2. Login with your backend
    const response = await fetch('/api/v1/auth/firebase/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        firebaseUid: firebaseUser.uid
      })
    });

    const data = await response.json();
    
    if (response.ok) {
      // Store JWT tokens
      localStorage.setItem('accessToken', data.tokens.accessToken);
      localStorage.setItem('refreshToken', data.tokens.refreshToken);
      
      return data;
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

// Get user profile
const getUserProfile = async (firebaseUid) => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    
    const response = await fetch(`/api/v1/auth/firebase/profile/${firebaseUid}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();
    
    if (response.ok) {
      return data;
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Get profile error:', error);
    throw error;
  }
};

// Update user profile
const updateUserProfile = async (firebaseUid, profileData) => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    
    const response = await fetch(`/api/v1/auth/firebase/profile/${firebaseUid}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(profileData)
    });

    const data = await response.json();
    
    if (response.ok) {
      return data;
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Update profile error:', error);
    throw error;
  }
};
```

### React Native Example

```javascript
import auth from '@react-native-firebase/auth';

// Register user
const registerUser = async (email, password, userData) => {
  try {
    // 1. Register with Firebase
    const userCredential = await auth().createUserWithEmailAndPassword(email, password);
    const firebaseUser = userCredential.user;

    // 2. Register with your backend
    const response = await fetch('https://your-api.com/api/v1/auth/firebase/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        firebaseUid: firebaseUser.uid,
        email: email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        role: 'user',
        emailVerified: firebaseUser.emailVerified,
        phoneVerified: false
      })
    });

    const data = await response.json();
    
    if (response.ok) {
      // Store tokens securely (use AsyncStorage or secure storage)
      await AsyncStorage.setItem('accessToken', data.tokens.accessToken);
      await AsyncStorage.setItem('refreshToken', data.tokens.refreshToken);
      
      return data;
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

// Login user
const loginUser = async (email, password) => {
  try {
    // 1. Login with Firebase
    const userCredential = await auth().signInWithEmailAndPassword(email, password);
    const firebaseUser = userCredential.user;

    // 2. Login with your backend
    const response = await fetch('https://your-api.com/api/v1/auth/firebase/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        firebaseUid: firebaseUser.uid
      })
    });

    const data = await response.json();
    
    if (response.ok) {
      // Store tokens securely
      await AsyncStorage.setItem('accessToken', data.tokens.accessToken);
      await AsyncStorage.setItem('refreshToken', data.tokens.refreshToken);
      
      return data;
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};
```

## 🔐 Security Considerations

1. **Firebase UID Validation**: The backend validates that the Firebase UID is provided and unique.

2. **JWT Token Management**: The backend generates JWT tokens for API access, separate from Firebase tokens.

3. **Rate Limiting**: Firebase endpoints have rate limiting to prevent abuse.

4. **Input Validation**: All inputs are validated and sanitized.

5. **Audit Logging**: All Firebase authentication events are logged for security monitoring.

## 📝 Error Handling

### Common Error Responses

**400 - Bad Request:**
```json
{
  "error": "Validation failed",
  "message": "Please check your input",
  "details": [
    {
      "field": "firebaseUid",
      "message": "Firebase UID is required",
      "value": ""
    }
  ]
}
```

**409 - Conflict:**
```json
{
  "error": "User already exists",
  "message": "A user with this Firebase UID or email already exists"
}
```

**401 - Unauthorized:**
```json
{
  "error": "User not found",
  "message": "No user found with this Firebase UID"
}
```

**500 - Internal Server Error:**
```json
{
  "error": "Firebase registration failed",
  "message": "An error occurred during Firebase user registration"
}
```

## 🚀 Best Practices

1. **Always validate Firebase tokens** on the frontend before calling backend endpoints.

2. **Store JWT tokens securely** (use secure storage in mobile apps).

3. **Implement token refresh** logic to handle expired JWT tokens.

4. **Handle offline scenarios** gracefully in mobile apps.

5. **Monitor authentication events** for security and analytics.

6. **Implement proper error handling** for network failures and Firebase errors.

## 📱 Mobile App Considerations

1. **Use secure storage** for JWT tokens (Keychain for iOS, Keystore for Android).

2. **Implement biometric authentication** for additional security.

3. **Handle Firebase token refresh** automatically.

4. **Implement offline-first** authentication flow.

5. **Use push notifications** for security alerts and reminders. 