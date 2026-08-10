# Deploying to Cloudflare Workers with Wrangler & GitHub Actions

This guide provides step-by-step instructions on how to deploy this project (**RepoDeck**) to Cloudflare Workers using Wrangler CLI locally and automatically via GitHub Actions CI/CD.

---

## 📋 Prerequisites

Before starting, ensure you have:
1. A **Cloudflare Account** ([Sign up here](https://dash.cloudflare.com/sign-up)).
2. A **GitHub Repository** containing your project code.
3. **Node.js** (v18 or higher) installed locally for CLI deployment and testing.

---

## 🔑 Step 1: Create a Cloudflare API Token

To allow GitHub Actions (and Wrangler) to deploy to your Cloudflare account, you need an API Token with worker deployment permissions.

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Go to **My Profile** (top right icon) → **API Tokens**.
3. Click **Create Token**.
4. Find the **Edit Cloudflare Workers** template and click **Use template**.
5. Set the token permissions to:
   - **Account** → **Workers Scripts** → **Edit**
   - **User** → **User Details** → **Read**
6. Under **Account Resources**, select **Include** → **All accounts** (or select your specific account).
7. Click **Continue to summary** and then **Create Token**.
8. ⚠️ **Copy the API Token immediately** and store it securely. You won't be able to view it again.

*(Optional)* Note your **Cloudflare Account ID** found in the right sidebar of the Cloudflare Dashboard overview page for your account.

---

## 🔐 Step 2: Configure GitHub Repository Secrets

Add your Cloudflare API Token to your GitHub repository secrets so GitHub Actions can authenticate with Cloudflare.

### Option A: Using the GitHub Web Interface
1. Navigate to your repository on GitHub.
2. Go to **Settings** → **Secrets and variables** → **Actions**.
3. Click **New repository secret**.
4. Fill in the details:
   - **Name**: `CLOUDFLARE_API_TOKEN`
   - **Secret**: *(Paste the API token generated in Step 1)*
5. Click **Add secret**.

### Option B: Using GitHub CLI (`gh`)
If you have the [GitHub CLI](https://cli.github.com/) installed and authenticated:

```bash
# Pass token directly via command line
gh secret set CLOUDFLARE_API_TOKEN --body "YOUR_CLOUDFLARE_API_TOKEN"

# Or set interactively (prompts for secret value securely)
gh secret set CLOUDFLARE_API_TOKEN
```

---

## ⚙️ Step 3: Project Configuration (`wrangler.toml`)

Ensure your [`wrangler.toml`](file:///home/unreal/docker/digital-hub/wrangler.toml) configuration file in the project root is properly configured:

```toml
name = "repodeck"
main = "src/worker.js"
compatibility_date = "2025-07-01"

[assets]
directory = "./public"
not_found_handling = "404-page"
```

### Key Fields:
- `name`: The name of your Cloudflare Worker service.
- `main`: Entry point for the Cloudflare Worker script.
- `compatibility_date`: Cloudflare Workers compatibility date flag.
- `[assets]`: Configures static assets directory (`./public`) served directly from Cloudflare's global network edge.

---

## 🚀 Step 4: Setup GitHub Actions Workflow

Create or verify the GitHub Actions workflow file at [`.github/workflows/deploy.yml`](file:///home/unreal/docker/digital-hub/.github/workflows/deploy.yml):

```yaml
name: Deploy to Cloudflare Workers

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Deploy with Wrangler
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
```

### How it works:
- Triggers automatically whenever changes are pushed to the `main` branch.
- Uses official `cloudflare/wrangler-action@v3` action to authenticate and deploy the worker.

---

## 💻 Step 5: Local Deployment with Wrangler CLI (Optional)

You can also deploy directly from your local machine using Wrangler CLI.

### 1. Login to Cloudflare
```bash
npx wrangler login
```
This opens a browser tab allowing you to authorize Wrangler with your Cloudflare account.

### 2. Preview locally (Development Server)
```bash
npx wrangler dev
```
Starts a local server simulating the Cloudflare Worker environment at `http://localhost:8787`.

### 3. Deploy to Cloudflare
```bash
npx wrangler deploy
```
This builds and publishes your assets and Worker code to Cloudflare Workers.

---

## ✅ Step 6: Verify Deployment

1. Once the GitHub Actions workflow completes or `wrangler deploy` finishes, Wrangler will output your worker URL (e.g., `https://repodeck.<your-subdomain>.workers.dev`).
2. Open the URL in your browser to verify the deployment.
3. You can manage deployments, inspect logs, and monitor metrics in the [Cloudflare Dashboard Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) section.
