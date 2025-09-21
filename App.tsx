
import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ColorPalette } from './components/ColorPalette';
import { ResultDisplay } from './components/ResultDisplay';
import { HAIR_COLORS } from './constants';
import { type HairColor } from './types';
import { editImage } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<HairColor | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = useCallback((file: File) => {
    setOriginalImage(file);
    setOriginalImageUrl(URL.createObjectURL(file));
    setGeneratedImage(null);
    setGeneratedText(null);
    setError(null);
  }, []);

  const handleColorSelect = useCallback((color: HairColor) => {
    setSelectedColor(color);
  }, []);

  const handleSubmit = async () => {
    if (!originalImage || !selectedColor) {
      setError("Please upload an image and select a color.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    setGeneratedText(null);

    try {
      const base64Image = await fileToBase64(originalImage);
      const prompt = `Change the character's hair color to ${selectedColor.name}.`;

      const result = await editImage(base64Image, originalImage.type, prompt);

      if (result.imageUrl) {
        setGeneratedImage(result.imageUrl);
      }
      if (result.text) {
        setGeneratedText(result.text);
      }
      if (!result.imageUrl && !result.text) {
        setError("The AI model did not return an image or text. Please try again.");
      }

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            AI Hair Color Changer
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Upload a character, pick a color, and see the magic happen!
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="flex flex-col gap-8">
            <ImageUploader onImageUpload={handleImageUpload} imageUrl={originalImageUrl} />
          </div>
          <div className="flex flex-col gap-8 p-6 bg-gray-800 rounded-2xl shadow-lg">
            <ColorPalette
              colors={HAIR_COLORS}
              selectedColor={selectedColor}
              onColorSelect={handleColorSelect}
            />
             <button
              onClick={handleSubmit}
              disabled={!originalImage || !selectedColor || isLoading}
              className="w-full py-3 px-6 rounded-lg text-lg font-semibold transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
            >
              {isLoading ? 'Generating...' : 'Change Hair Color'}
            </button>
          </div>
        </main>
        
        {error && (
            <div className="bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
            </div>
        )}

        <ResultDisplay
          originalImageUrl={originalImageUrl}
          generatedImageUrl={generatedImage}
          isLoading={isLoading}
        />

        {generatedText && (
          <div className="mt-8 p-6 bg-gray-800 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-2 text-indigo-400">AI Note:</h3>
            <p className="text-gray-300">{generatedText}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
