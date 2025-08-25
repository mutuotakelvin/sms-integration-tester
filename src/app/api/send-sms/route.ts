import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const clientData = await request.json();
    const { userid, password, senderid, mobile, msg } = clientData;

    if (!userid || !password || !senderid || !mobile || !msg) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // 1. Create the 'sms' array structure required by the external API.
    const mobileNumbers: string[] = mobile.split(',').map((m: string) => m.trim()).filter((m: string) => m);
    const smsPayload = mobileNumbers.map(number => ({
      mobile: [number],
      msg: msg,
    }));

    // 2. Construct the final JSON body to match the API's expected format.
    const apiRequestBody = {
      userid,
      password,
      senderid,
      msgType: "text",
      duplicatecheck: "true",
      sendMethod: "quick",
      sms: smsPayload, // Use the array directly
    };

    // 3. Make the POST request, sending the data as 'application/json'.
    const apiResponse = await fetch('https://smsportal.hostpinnacle.co.ke/SMSApi/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }, // Changed header
      body: JSON.stringify(apiRequestBody), // Send the entire object as a JSON string
    });

    // --- RESPONSE HANDLING ---
    const responseText = await apiResponse.text();
    let responseData;

    try {
      responseData = JSON.parse(responseText);
    } catch (e) {
      // If parsing fails, it's not JSON. Treat the raw text as the error message.
      return NextResponse.json({ error: responseText }, { status: apiResponse.status });
    }
    
    if (!apiResponse.ok) {
      const errorMessage = responseData.responses?.[0]?.['error-code-desc'] || responseData.message || 'Failed to send SMS';
      return NextResponse.json({ error: errorMessage }, { status: apiResponse.status });
    }

    return NextResponse.json(responseData, { status: 200 });

  } catch (error) {
    console.error('API Route Error:', error);
    return NextResponse.json({ error: 'An internal server error occurred.' }, { status: 500 });
  }
}