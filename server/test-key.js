require('dotenv').config()
const { PredictionServiceClient } = require('@google-cloud/aiplatform')

try {
  const client = new PredictionServiceClient()
  console.log('✅ Vertex AI client loaded successfully!')
} catch (error) {
  console.error('❌ Error loading Vertex AI client:', error)
}
