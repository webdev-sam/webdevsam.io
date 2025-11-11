# Deployment Guide

This document explains how to deploy your portfolio website to DreamHost using GitHub Actions.

## Tech Stack

- **Frontend Framework**: Alpine.js (SPA with client-side routing)
- **Styling**: Tailwind CSS (via CDN)
- **Content**: Markdown files for blog posts
- **Deployment**: GitHub Actions → DreamHost via SFTP

## Prerequisites

Before deploying, you need to set up the following GitHub Secrets in your repository:

### Setting Up GitHub Secrets

1. Go to your GitHub repository
2. Click on **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret** and add the following:

#### Required Secrets

| Secret Name | Description | Example |
|------------|-------------|---------|
| `FTP_SERVER` | Your DreamHost SFTP server address | `ftp.yourdomain.com` or `yoursite.dreamhosters.com` |
| `FTP_USERNAME` | Your DreamHost SFTP username | `your_username` |
| `FTP_PASSWORD` | Your DreamHost SFTP password | `your_secure_password` |

### How to Find Your DreamHost SFTP Credentials

1. Log in to your [DreamHost Panel](https://panel.dreamhost.com/)
2. Navigate to **Manage Websites**
3. Click on your domain (webdevsam.io)
4. Under **Manage Your Site**, find the **SFTP** section
5. Note your:
   - **Server**: This is your `FTP_SERVER`
   - **Username**: This is your `FTP_USERNAME`
   - **Password**: Use your existing password or create a new one

## Deployment Workflow

### Automatic Deployment

The site automatically deploys to DreamHost when you push to the `main` branch:

```bash
git add .
git commit -m "Your commit message"
git push origin main
```

### Manual Deployment

You can also trigger a deployment manually:

1. Go to your GitHub repository
2. Click on **Actions**
3. Select **Deploy to DreamHost** workflow
4. Click **Run workflow** → **Run workflow**

## What Gets Deployed

The deployment process uploads all files from your repository **except**:

- `.git/` and `.github/` directories
- `.vscode/` and `.idea/` directories
- `node_modules/` (if present)
- `.env*` files
- Log files (`*.log`)
- Documentation files (`README.md`, `NOTES.md`, `TODO.md`)
- System files (`.DS_Store`, `Thumbs.db`)

## What Should NOT Be Public

The following items are excluded from your repository via `.gitignore`:

### Sensitive Data
- `.env` files (environment variables)
- `*.key` and `*.pem` files (private keys)
- `secrets.json` (any secrets configuration)
- `.ftpconfig` and `sftp-config.json` (FTP client configs)

### Development Files
- Editor configs (`.vscode/`, `.idea/`)
- Log files (`*.log`)
- Temporary files (`*.tmp`, `.cache/`)
- Backup files (`*.bak`)

### Personal Notes
- `NOTES.md`
- `TODO.md`
- `content/drafts/` (draft blog posts)

## CI/CD Pipeline

### Continuous Integration (CI)

On every push, the CI workflow validates:

1. ✅ HTML file structure
2. ✅ Sensitive data scanning (checks for hardcoded passwords, API keys)
3. ✅ Internal link validation
4. ✅ File size checks (warns about files >5MB)

### Continuous Deployment (CD)

On push to `main` branch:

1. ✅ Checks out the code
2. ✅ Deploys to DreamHost via SFTP
3. ✅ Excludes development and sensitive files

## Troubleshooting

### Deployment Fails

1. **Check GitHub Secrets**: Ensure all three secrets are set correctly
2. **Verify SFTP Access**: Test your credentials using an FTP client like FileZilla
3. **Check Logs**: Go to Actions tab and review the deployment logs

### Site Not Updating

1. **Clear Browser Cache**: Hard refresh with `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. **Check DreamHost**: Verify files were uploaded in your DreamHost panel
3. **Wait**: Sometimes it takes a few minutes for changes to propagate

### SFTP Connection Issues

- Ensure you're using the correct server address
- Check if your IP is blocked (DreamHost may block after failed attempts)
- Verify your password hasn't expired

## Security Best Practices

✅ **DO:**
- Keep secrets in GitHub Secrets (never commit them)
- Use strong, unique passwords for SFTP
- Regularly update your credentials
- Review the CI security scan results

❌ **DON'T:**
- Commit `.env` files
- Hardcode API keys or passwords in your code
- Share your SFTP credentials
- Commit sensitive personal information

## Contact

If you need help with deployment, contact:
- **Email**: sam@webdevsam.io
- **GitHub**: [@webdev-sam](https://github.com/webdev-sam)

---

Last Updated: November 2025
