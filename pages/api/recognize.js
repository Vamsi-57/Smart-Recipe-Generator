// pages/api/recognize.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { image } = req.body;

  const API_KEY = process.env.CLARIFAI_API_KEY;

  try {
    const response = await fetch('https://api.clarifai.com/v2/models/general-image-recognition/outputs'
, {
      method: 'POST',
      headers: {
        'Authorization': `Key ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        inputs: [
          {
            data: {
              image: {
                base64: image
              }
            }
          }
        ]
      })
    });

const text = await response.text();
console.log('Clarifai raw response:', text);

let result;
try {
  result = JSON.parse(text);
} catch (parseError) {
  return res.status(500).json({ error: 'Failed to parse Clarifai response' });
}

    if (!result.outputs || !result.outputs[0].data.concepts) {
      return res.status(500).json({ error: 'No labels returned' });
    }

    const labels = result.outputs[0].data.concepts.map(c => c.name.toLowerCase());
    return res.status(200).json({ labels });

  } catch (err) {
    console.error('Clarifai API Error:', err);
    return res.status(500).json({ error: 'Image recognition failed' });
  }
}
