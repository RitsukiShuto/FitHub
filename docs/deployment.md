# Deployment Guide

This guide explains how to set up and manage the deployment of FitHub using Firebase App Hosting.

## Architecture Overview

FitHub uses a multi-environment deployment strategy:
- **Development**: Deployed from the `develop` branch.
- **Production**: Deployed from the `main` branch.

Each environment is managed by a separate Firebase project to ensure isolation of data and secrets.

## Prerequisites

- [Firebase CLI](https://firebase.google.com/docs/cli) installed (`npm install -g firebase-tools`).
- A GitHub repository containing the FitHub source code.
- Permissions to create projects in the [Firebase Console](https://console.firebase.google.com/).

## 1. Create Firebase Projects

You need to create two Firebase projects:

1.  **Development**: `dev-fithub` (or similar).
2.  **Production**: `prod-fithub-placeholder` (as defined in the design).

To create a project:
- Go to the [Firebase Console](https://console.firebase.google.com/).
- Click **Add project** and follow the instructions.
- (Optional but recommended) Upgrade to the **Blaze plan** (pay-as-you-go), as App Hosting requires it.

## 2. Set Up App Hosting

For each project (dev and prod), follow these steps:

1.  In the Firebase Console, navigate to **Build** > **App Hosting**.
2.  Click **Get started**.
3.  Connect your GitHub repository to Firebase.
4.  Configure the deployment settings:
    - **Backend ID**: e.g., `fithub-dev` or `fithub-prod`.
    - **Branch**: Set to `develop` for the dev project and `main` for the prod project.
    - **Root Directory**: `/` (default).
5.  Click **Finish and Deploy**.

## 3. Provision Secrets

Firebase App Hosting integrates with Google Cloud Secret Manager. You must set the required secrets for each project using the Firebase CLI.

### Required Secrets
- `SUPABASE_URL`: Your Supabase project URL.
- `SUPABASE_ANON_KEY`: Your Supabase anonymous key.
- `OPENAI_API_KEY`: Your OpenAI API key.

### Setting Secrets

Run the following commands for each environment (ensure you are logged into the correct project using `firebase use <project-id>`):

```bash
# Set Supabase URL
firebase apphosting:secrets:set SUPABASE_URL

# Set Supabase Anon Key
firebase apphosting:secrets:set SUPABASE_ANON_KEY

# Set OpenAI API Key
firebase apphosting:secrets:set OPENAI_API_KEY
```

When prompted, paste the value for each secret. These secrets are automatically mapped to environment variables as defined in `apphosting.dev.yaml` and `apphosting.prod.yaml`.

## 4. GitHub Actions Workflows

We use GitHub Actions to ensure code quality before deployment.

- **`CI Dev` (`ci-dev.yml`)**: Runs on every push or pull request to the `develop` branch.
- **`CI Prod` (`ci-prod.yml`)**: Runs on every push or pull request to the `main` branch.

### Automated Checks
The workflows perform the following steps:
1.  **Install dependencies**: `npm ci`
2.  **Lint**: `npm run lint`
3.  **Test**: `npm test`
4.  **Build**: `npm run build`

Firebase App Hosting will only trigger a deployment if the GitHub Actions (or other CI checks) pass, or it will deploy in parallel depending on your Firebase settings. However, our workflows act as a manual gate for pull requests.

## Environment Variable Mapping

The following table shows how secrets are mapped to application environment variables:

| Secret Name | Application Variable | Availability |
|-------------|----------------------|--------------|
| `SUPABASE_URL` | `NEXT_PUBLIC_SUPABASE_URL` | Build & Runtime |
| `SUPABASE_ANON_KEY` | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Build & Runtime |
| `OPENAI_API_KEY` | `OPENAI_API_KEY` | Runtime Only |

> **Note**: `NEXT_PUBLIC_` variables are available on the client side. `OPENAI_API_KEY` is kept server-side (Runtime Only) for security.
