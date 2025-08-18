# Maestro Test Configuration

This directory contains Maestro test configuration for automated UI testing of the Fynd Commerce App.

## Environment Setup

Before running Maestro tests, you need to set up environment variables for test credentials.

### 1. Create .env file

Create a `.env` file in the root directory with the following variables:

```bash
# Application Configuration
APPLICATION_ID=your_application_id
APPLICATION_TOKEN=your_application_token
DOMAIN=your_domain

# Maestro Test Credentials
# Replace these with your actual test account credentials
TEST_MOBILE_NUMBER=your_test_mobile_number
TEST_PASSWORD=your_test_password
TEST_EMAIL=your_test_email@example.com
TEST_USERNAME=your_test_username
TEST_DISPLAY_NAME=Your Test Name
```

## Running Tests

### Android

```bash
./maestro/scripts/android.sh
```

### iOS

```bash
./maestro/scripts/ios.sh
```

## Environment Variables

- `TEST_MOBILE_NUMBER`: The mobile number used for login testing
- `TEST_PASSWORD`: The password used for login testing
- `TEST_EMAIL`: The email address used for login testing
- `TEST_USERNAME`: The username used for login testing
- `TEST_DISPLAY_NAME`: The display name expected after successful login
- `APP_ID`: The application bundle ID (automatically set by scripts)
- `PLATFORM`: The platform being tested (Android/iOS, automatically set by scripts)

## Security Notes

- Never commit the actual `.env` file to version control
- Use test accounts only, not production credentials
- The `.env` file is already in `.gitignore` to prevent accidental commits
