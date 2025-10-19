import { type NextRequest, NextResponse } from "next/server"

// Mock health knowledge base
const healthKnowledgeBase = {
  "lemon water cancer": {
    verdict: "false",
    explanation: "Lemon water has no scientific evidence to cure cancer. Cancer requires medical treatment.",
    confidence: 98,
    sources: ["WHO", "PubMed", "CDC"],
  },
  "vaccines autism": {
    verdict: "false",
    explanation: "Multiple large-scale studies have found no link between vaccines and autism.",
    confidence: 99,
    sources: ["CDC", "WHO", "Lancet"],
  },
  "turmeric immunity": {
    verdict: "misleading",
    explanation: "Turmeric has some anti-inflammatory properties, but it's not a cure-all for immunity.",
    confidence: 85,
    sources: ["PubMed", "ICMR"],
  },
  "garlic covid": {
    verdict: "false",
    explanation: "Garlic has no proven effect in preventing or treating COVID-19.",
    confidence: 96,
    sources: ["WHO", "CDC"],
  },
  "water weight gain": {
    verdict: "false",
    explanation: "Drinking water after meals does not cause weight gain. Water has no calories.",
    confidence: 97,
    sources: ["Nutrition Science", "PubMed"],
  },
}

export async function POST(request: NextRequest) {
  try {
    const { claim } = await request.json()

    if (!claim || claim.trim().length === 0) {
      return NextResponse.json({ error: "Claim is required" }, { status: 400 })
    }

    // Normalize claim for matching
    const normalizedClaim = claim.toLowerCase()

    // Find matching claim in knowledge base
    let result = null
    for (const [key, value] of Object.entries(healthKnowledgeBase)) {
      if (normalizedClaim.includes(key)) {
        result = value
        break
      }
    }

    // If no match found, generate a generic response
    if (!result) {
      result = {
        verdict: "unverified",
        explanation: `This claim requires further research. Please consult with healthcare professionals for medical advice.`,
        confidence: 45,
        sources: ["Medical Professional Consultation Recommended"],
      }
    }

    return NextResponse.json({
      verdict: result.verdict,
      explanation: result.explanation,
      confidence: result.confidence,
      sources: result.sources,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Verification error:", error)
    return NextResponse.json({ error: "Failed to verify claim" }, { status: 500 })
  }
}
