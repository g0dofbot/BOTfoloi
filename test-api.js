// No import needed for native fetch

const key = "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";

async function test(model) {
  console.log(`Testing model: ${model}`);
  const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${key}`,
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: model,
      messages: [{role: "user", content: "hi"}],
      max_tokens: 50
    })
  });
  
  if (!response.ok) {
    console.log(`Error: ${response.status}`);
    console.log(await response.text());
  } else {
    const data = await response.json();
    console.log(`Success:`, data.choices[0].message.content);
  }
}

async function run() {
  await test("moonshotai/kimi-k2.6");
  await test("meta/llama-3.1-8b-instruct");
}

run();
