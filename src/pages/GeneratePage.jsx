import { useState } from "react"
import IdeaForm from "../components/ideaForm"
import ImagePreview from "../components/imagePreview"
import InkLoader from "../components/inkLoader"

const GeneratePage = () => {
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleGenerate = async (prompt) => {
    try {
      setLoading(true)
      setError("")
      setImage(null)

      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer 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`,
          "HTTP-Referer": "http://localhost:5173/",
          "X-Title": "AI Tattoo Generator",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash-image-preview",
          messages: [
            {
              role: "user",
              content: `Create a unique tattoo design based on this idea: "${prompt}".
              The tattoo style must be clean, high contrast and suitable for body ink.
              Prefer black and white with detailed line art and avoid shading.
              Avoid text and backgrounds.`,
            },
          ],
          modalities: ["image", "text"],
        }),
      })

      const text = await response.text()
      if (!text) throw Error("Empty response from model")

      const data = JSON.parse(text)

      console.log("------")
      console.log(data)
      console.log("------")

      // ✅ extract image URL correctly
      const imageUrl = data?.choices?.[0]?.message?.content?.[0]?.image_url
      if (!imageUrl) throw new Error("No image returned by the model")

      setImage(imageUrl)

    } catch (err) {
      console.error(err)
      setError("Failed to generate image. Check API key/model and try again")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <IdeaForm onGenerate={handleGenerate} />
      <div className="mt-8">
        {loading ? (
          <InkLoader label="drawing your tattoo..." />
        ) : (
          <ImagePreview image={image} error={error} />
        )}
      </div>
    </div>
  )
}

export default GeneratePage
