import React, { useState } from "react";
import "./AiPlay.css";

const AiPlay = () => {
  // State for inputs
  const [textPrompt, setTextPrompt] = useState("");
  const [imagePrompt, setImagePrompt] = useState("");

  // State for outputs
  const [generatedText, setGeneratedText] = useState("");
  const [generatedImage, setGeneratedImage] = useState("");

  // Handle LLM text generation
  const handleGenerateText = () => {
    if (!textPrompt.trim()) return;

    // Example placeholder logic – replace with actual API call
    setGeneratedText(
      `You asked: "${textPrompt}". This is a placeholder response from AI.`
    );
  };

  // Handle image generation
  const handleGenerateImage = () => {
    if (!imagePrompt.trim()) return;

    // Example placeholder logic – replace with actual API call
    // Here we just show a placeholder image
    setGeneratedImage(
      "https://via.placeholder.com/400x300.png?text=Generated+Image"
    );
  };

  return (
    <div className="ai-play">
      <div className="ai-play-heading">
        <h1>AI Playground</h1>
        <p>Harness the power of AI with LLM and image generation</p>
      </div>

      <div className="top-part">
        {/* Text Generation */}
        <div className="top-part-list">
          <div className="top-part-list-heading">
            <h2>Text Generation (LLM)</h2>
          </div>
          <textarea
            value={textPrompt}
            onChange={(e) => setTextPrompt(e.target.value)}
            placeholder='Ask anything.. Try: "Write a haiku about coding" or "What is the weather in New York?"'
          />
          <button className="sml-btn">Internet Context</button>
          <button className="big-btn btn-1" onClick={handleGenerateText}>
            Generate Response
          </button><br /><br />

          {/* Display generated text */}
          {generatedText && (
            <div className="text-response">
              <h3>AI Response:</h3>
              <p>{generatedText}</p>
            </div>
          )}
        </div>

        {/* Image Generation */}
        <div className="top-part-list">
          <div className="top-part-list-heading">
            <h2>Image Generation</h2>
          </div>
          <textarea
            value={imagePrompt}
            onChange={(e) => setImagePrompt(e.target.value)}
            placeholder='Describe the image you want... Try: "A futuristic city at sunset with flying cars"'
          />
          <button className="big-btn btn-2" onClick={handleGenerateImage}>
            Generate Image
          </button>

          {/* Display generated image */}
          <div className="image-place">
            {generatedImage ? (
              <img src={generatedImage} alt="Generated AI" />
            ) : (
              <p>Your image will appear here</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom examples */}
      <div className="ai-bottom-part">
        <h2>Try These Examples</h2>
        <div className="bottom-ai-div">
          <div className="bottom-div-ai-list first-bottom-ai-div">
            <h4>LLM Prompts:</h4>
            <ul>
              <li>"Write a professional email about a project update"</li>
              <li>"Explain quantum computing in simple terms"</li>
              <li>"What are the top tourist attractions in Paris?"</li>
            </ul>
          </div>
          <div className="bottom-div-ai-list second-bottom-ai-div">
            <h4>Image Prompts:</h4>
            <ul>
              <li>"A mystical forest with glowing mushrooms"</li>
              <li>"Modern office space with plants and natural light"</li>
              <li>"Abstract art with vibrant colors and geometric shapes"</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiPlay;
