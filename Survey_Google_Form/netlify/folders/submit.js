export async function handler(event) {
  // Only allow POST
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: "Method Not Allowed"
    };
  }

  try {
    // Parse incoming JSON
    const data = JSON.parse(event.body);

    // Add server-side timestamp
    data.submittedAt = new Date().toISOString();

    // ✅ TEMPORARY: log the response
    // You will see this in Netlify → Functions → Logs
    console.log("NEW SURVEY SUBMISSION:", data);

    // Respond success to browser
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ success: true })
    };

  } catch (error) {
    console.error("SUBMISSION ERROR:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({ success: false })
    };
  }
}
