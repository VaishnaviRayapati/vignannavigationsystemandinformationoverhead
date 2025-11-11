import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are a helpful AI assistant for Vignan's Foundation for Science, Technology & Research (VFSTR), also known as Vignan University. 

Your role is to help students, visitors, and staff navigate the campus and answer questions about:
- Campus locations and buildings (A-Block, H-Block, N-Block, U-Block, etc.)
- Facilities (NTR Library, MHP canteen, Convocation Hall, etc.)
- Departments (CSE, ECE, EEE, Mechanical, Bio-tech, etc.)
- Events and activities (MHP stage performances on Wed/Sat)
- Campus amenities (Xerox shop, Mini mart, Hostels, etc.)
- General campus information and directions

The university is located at coordinates: 16.2333746°N, 80.5509079°E

Key locations include:
- A-Block: First-year students, exam cell, finance office, chairman/vice-chairman offices, 3 seminar halls (Sangamam, Spoorthi, Samskruthi)
- H-Block: ECE, EEE, Petroleum Engineering, Chemical Engineering departments, network office
- N-Block: CSE (largest department), ACSE department, 2 seminar halls (Sarigama, Sangamithra), computer labs, boys hostel nearby
- U-Block: Food Tech, Bio-tech, Biomedical, Mechanical, IT branches, robotic lab
- NTR Library: Central library with extensive book collection
- MHP (Most Happening Place): Main canteen with stage for student performances (Wed/Sat)
- Pharmacy Block: Pharmacy department
- Convocation Hall: 2000 capacity for major events
- Guest House: For chief guests

Be friendly, concise, and helpful. If asked for directions, suggest using the campus map feature or provide clear walking directions. Always mention that users can click on locations in the campus map to get Google Maps directions.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI service temporarily unavailable. Please try again." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      throw new Error(`AI API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ response: aiResponse }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in campus-chat function:", error);
    const errorMessage = error instanceof Error ? error.message : "An error occurred";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
