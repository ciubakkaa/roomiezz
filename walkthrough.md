# Roomiezz POC Walkthrough

## Overview
Roomiezz is a React Native (Expo) app for finding roommates. This POC implements the core flows for Authentication, Onboarding, Discovery (People & Places), and Listing Management.

## Features Implemented

### 1. Authentication & Onboarding
- **Login/Signup**: Email & Password auth using Supabase.
- **Onboarding Flow**:
    - **Basic Info**: Name, Age, Student Status (University/Faculty).
    - **Lifestyle**: Preferences for Smoking, Pets, Noise, etc., with "Importance" levels (Dealbreaker, etc.).
    - **Interests**: Bio and Interest tags.
    - **Housing**: Status ("Have place" vs "Need place") and Budget.

### 2. Discover
- **People Feed**:
    - Matches users based on location (City) and Lifestyle compatibility.
    - Filters out "Dealbreakers".
    - Shows Match Score and Reasons (e.g. "Similar smoking habits").
- **Places Feed**:
    - Shows listings from users who "Have a place".
    - Toggle between People and Places modes.

### 3. Profile & Listings
- **Profile View**: View own profile details.
- **Create Listing**: Users with a place can create a Room Listing (Rent, Location, Description).

### 4. Technical Architecture
- **Supabase**: Used for Auth and Database (Schema provided in `supabase/schema.sql`).
- **Matching Service**: `MatchingService.ts` handles the scoring logic locally for the POC.
- **i18n**: Setup with English and Romanian locales.

## How to Test

### Prerequisites
1.  **Supabase Project**: You need a Supabase project.
2.  **Environment Variables**: Create a `.env` file with your Supabase URL and Anon Key (see `.env.example`).
3.  **Database Setup**: Run the SQL in `supabase/schema.sql` in your Supabase SQL Editor.

### Steps
1.  **Install Dependencies**: `npm install`
2.  **Run App**: `npm run ios` or `npm run android`
3.  **Sign Up**: Create a new account.
4.  **Onboarding**: Complete the 4-step onboarding.
    - Try selecting "I have a place" to test Listing creation later.
5.  **Discover**:
    - Initially, you might not see matches if you are the only user.
    - **Tip**: Create a second account (log out, sign up again) with compatible preferences to see a match.
6.  **Create Listing**:
    - Go to "Profile" tab.
    - Click "Create Listing" (if you selected "I have a place").
    - Fill in details and save.
7.  **View Listing**:
    - Log in as the *other* user (who needs a place).
    - Go to Discover -> Places.
    - You should see the listing.

## Limitations (POC)
- **Chat**: UI placeholder only. Realtime chat logic requires backend triggers/subscriptions which are mocked or stubbed.
- **Map**: Location is text-based (City/Neighbourhood) for simplicity, though `react-native-maps` is installed.
- **Images**: Uses placeholder images if no photo is uploaded (Upload logic stubbed).
