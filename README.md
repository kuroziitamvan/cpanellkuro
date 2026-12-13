# CPanel Telegram Bot

A safe starter for a Telegram bot that can provide basic bot information and admin-only utility commands.

## Included
- `/start`, `/help`, `/id`, and `/status`
- Admin allowlist
- Environment-based bot token configuration
- No DDoS, flooding, spam, proxy-abuse, or arbitrary shell-execution features

## Requirements
- Node.js 18+
- A Telegram bot token from BotFather

## Setup
1. Copy `.env.example` to `.env`.
2. Set `BOT_TOKEN` and comma-separated `ADMIN_IDS`.
3. Run `npm install`.
4. Run `npm start`.

Never commit `.env`, bot tokens, logs, or private user data.
