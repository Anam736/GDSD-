export async function getFormDataFromTranscript(transcript) {
    const prompt = `
  Extract the following fields from this spoken apartment listing and return a JSON with these keys:
  {
    mainTitle: string,
    subTitle: string,
    buildYear: number,
    numberRooms: number,
    typeHeating: string,
    furtherFeatures: string,
    description: string,
    price: number,
    isAvailable: boolean,
    roomSize: number,
    distance: string,
    isFurnished: boolean
  }
  
  Transcript: """${transcript}"""
  ONLY return a clean JSON. Do not include any explanations or text.
  `;
  
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer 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`
      },
    //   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
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2
      })
    });
  
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
  
    try {
      return JSON.parse(content); // This will be your extracted form data
    } catch (err) {
      console.error("Failed to parse GPT response:", content);
      return {};
    }
  }
  