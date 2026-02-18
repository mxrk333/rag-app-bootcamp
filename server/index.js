require('dotenv').config()
const express = require('express')
const { PredictionServiceClient } = require('@google-cloud/aiplatform')

const app = express()
const port = 5000

// Load Vertex AI client
const client = new PredictionServiceClient()

app.get('/test-vertex', async (req, res) => {
  try {
    const project = 'YOUR_PROJECT_ID'
    const location = 'us-central1'
    const endpoint = 'YOUR_MODEL_ENDPOINT_ID'

    const request = {
      endpoint: client.endpointPath(project, location, endpoint),
      instances: [{ content: 'Hello from test!' }],
    }

    const [response] = await client.predict(request)
    res.json(response)
  } catch (error) {
    console.error(error)
    res.status(500).send('Vertex AI error')
  }
})

app.listen(port, () => console.log(`Server running on port ${port}`))
