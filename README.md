# How the SMS API Integration Works

This document provides a simple, step-by-step explanation of how our application sends SMS messages using the HostPinnacle API.

Think of our system as a smart and secure assistant. You give our assistant a simple instruction, and it handles all the complicated technical steps to make sure your message is sent correctly and reliably.
The Process in Four Simple Steps

Here’s a breakdown of what happens every time you send an SMS through our platform:
## Step 1: You Fill Out the Form

It all starts with the user interface on our website. You provide the necessary details in a simple form:

    Credentials: Your userid and password to authenticate with the SMS service.

    Sender ID: The name or number you want the message to come from (e.g., "PinnacleTip").

    Mobile Numbers: The phone number(s) you want to send the message to. You can enter multiple numbers separated by commas.

    Message: The actual text message you want to send.

When you click "Send SMS," all this information is securely sent to our server.

## Step 2: Our Server Acts as a Smart Middleman

This is the most important part of the process. Instead of your browser talking directly to the SMS provider, it talks to our server. Our server acts as a secure and intelligent intermediary that does three critical things:

    Security: It keeps your API password safe. Your credentials are never exposed in the web browser, protecting them from being compromised.

    Data Formatting: It takes the simple information you provided and reformats it into the complex, specific JSON structure that the HostPinnacle API requires.

    Number Correction: To improve delivery rates, our server automatically checks the phone numbers. If you enter a local Kenyan number like 0712..., it automatically converts it to the required international format (254712...) before sending it.

## Step 3: Sending the SMS to the Provider

Once the data is secure and perfectly formatted, our server sends the final, correct request to the HostPinnacle SMS API. HostPinnacle is the actual service that connects to mobile networks and delivers the text message to the recipient's phone.

## Step 4: Displaying the Confirmation

HostPinnacle's server sends an immediate response back to our server, confirming whether the message was accepted for delivery. Our server then relays this message back to your screen. You will see either:

    A Success message with a transaction ID.

    A clear Error message explaining what went wrong (e.g., "Invalid credentials" or "Empty message").

Visual Flowchart

This simple diagram shows the flow of information:

Request:
[Your Website Form]  ➡️  [Our Secure Server]  ➡️  [HostPinnacle API]  ➡️  [Recipient's Phone]

Response:
[Your Website UI]  ⬅️  [Our Secure Server]  ⬅️  [HostPinnacle API]
Key Benefits of This Approach

    Simplicity: You only need to interact with our easy-to-use form.

    Security: Your sensitive API credentials are never exposed on the front-end.

    Reliability: By handling data formatting and automatically correcting phone numbers, we prevent the most common errors and increase the likelihood of successful message delivery.
