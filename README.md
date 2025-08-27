# reCAPTCHA Next.js Sample

Sample implementation of Google reCAPTCHA v2 with Next.js that displays token response in a copyable modal.

## Features

- Form with Google reCAPTCHA v2
- Modal to display `g-recaptcha-response` token
- Copy button to copy token
- Server-side verification via API endpoint
- Client-side rendering to avoid hydration error

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Setup Google reCAPTCHA**
   - Register at [Google reCAPTCHA Admin](https://www.google.com/recaptcha/admin)
   - Select reCAPTCHA v2 "I'm not a robot" Checkbox
   - Add domains: `localhost`, `127.0.0.1`
   - Get Site Key and Secret Key

3. **Update environment variables**
   ```bash
   # .env.local
   RECAPTCHA_SECRET_KEY=your_secret_key_here
   NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_site_key_here
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Access application**
   ```
   http://localhost:3000/recaptcha-sample
   ```

## File Structure

```
├── pages/
│   ├── api/
│   │   └── verify-recaptcha.js    # API endpoint for verification
│   └── recaptcha-sample.js        # Main page with form
├── .env.local                     # Environment variables
├── package.json                   # Dependencies
└── README.md                      # Documentation
```

## How It Works

1. User fills form and completes reCAPTCHA
2. Token `g-recaptcha-response` is displayed in modal
3. Token can be copied for testing or debugging
4. Form submission verifies token via API endpoint
5. Server validates token with Google reCAPTCHA API

## API Endpoint

**POST** `/api/verify-recaptcha`

Request body:
```json
{
  "token": "g-recaptcha-response-token"
}
```

Response:
```json
{
  "success": true,
  "message": "reCAPTCHA verified successfully"
}
```