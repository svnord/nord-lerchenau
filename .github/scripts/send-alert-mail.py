"""Send one plain-text mail through any SMTP server, configured by environment.

Used by .github/workflows/uptime.yml. Nothing here is specific to a provider:
the host, login and recipient all come from repository secrets, so no address
or credential lives in this public repository.

Required: SMTP_HOST, SMTP_USER, SMTP_PASSWORD, ALERT_TO (comma separated).
Optional: SMTP_PORT (default 465; 465 = implicit TLS, anything else = STARTTLS),
          ALERT_FROM (default SMTP_USER).
Usage:    send-alert-mail.py "<subject>" "<body>"
Exit 0 and a notice when SMTP_HOST is not set, so the workflow works before the
secrets exist.
"""

import os
import smtplib
import ssl
import sys
from email.message import EmailMessage


def build_message(subject: str, body: str, sender: str, recipients: list[str]):
    message = EmailMessage()
    message["Subject"] = subject
    message["From"] = sender
    message["To"] = ", ".join(recipients)
    message.set_content(body)
    return message


def send(message: EmailMessage, host: str, port: int, user: str, password: str):
    context = ssl.create_default_context()
    if port == 465:
        with smtplib.SMTP_SSL(host, port, context=context, timeout=30) as server:
            server.login(user, password)
            server.send_message(message)
    else:
        with smtplib.SMTP(host, port, timeout=30) as server:
            server.starttls(context=context)
            server.login(user, password)
            server.send_message(message)


def main(argv: list[str]) -> int:
    if len(argv) != 3:
        print("usage: send-alert-mail.py <subject> <body>", file=sys.stderr)
        return 2

    host = os.environ.get("SMTP_HOST", "").strip()
    if not host:
        print("::notice::SMTP_HOST is not set, skipping the alert mail")
        return 0

    user = os.environ.get("SMTP_USER", "").strip()
    password = os.environ.get("SMTP_PASSWORD", "")
    recipients = [
        r.strip() for r in os.environ.get("ALERT_TO", "").split(",") if r.strip()
    ]
    if not user or not password or not recipients:
        print(
            "::error::SMTP_USER, SMTP_PASSWORD and ALERT_TO must be set",
            file=sys.stderr,
        )
        return 1

    port = int(os.environ.get("SMTP_PORT", "").strip() or "465")
    sender = os.environ.get("ALERT_FROM", "").strip() or user
    message = build_message(argv[1], argv[2], sender, recipients)
    send(message, host, port, user, password)
    print(f"Alert mail sent to {len(recipients)} recipient(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
