# File: shieldguard_api/services/alert_service.py

print("ANALYZE ENDPOINT CALLED")

import smtplib
import os

from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv


# Load environment variables
load_dotenv(".env")


# Email credentials from .env
EMAIL_USER = os.getenv("EMAIL_USER")
EMAIL_PASS = os.getenv("EMAIL_PASS")

# Receiver email (can also be stored in .env)
ALERT_RECEIVER = os.getenv("ALERT_RECEIVER", EMAIL_USER)


def send_email_alert(message: str, result: dict):
    """
    Send security alert email when high-risk event detected
    """

    if not EMAIL_USER or not EMAIL_PASS:
        print("⚠️ Email credentials not configured")
        return

    subject = "🚨 ShieldGuard Security Alert"

    body = f"""
ShieldGuard Threat Alert

A high-risk event has been detected by the system.

-------------------------
Message:
{message}

Decision: {result.get("decision")}
Risk Score: {result.get("risk_score")}
Severity: {result.get("severity")}

Explanation:
{result.get("explanation")}

-------------------------
Time: Automated Detection

ShieldGuard AI Security Platform
"""

    try:

        msg = MIMEMultipart()
        msg["From"] = EMAIL_USER
        msg["To"] = ALERT_RECEIVER
        msg["Subject"] = subject

        msg.attach(MIMEText(body, "plain"))

        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            server.login(EMAIL_USER, EMAIL_PASS)
            server.send_message(msg)

        print("✅ Alert email sent successfully")

    except Exception as e:
        print("❌ Email sending failed:", e)