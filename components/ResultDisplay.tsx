
import React from 'react';
import { Loader } from './Loader';

interface ResultDisplayProps {
  originalImageUrl: string | null;
  generatedImageUrl: string | null;
  isLoading: boolean;
}

const ImageBox: React.FC<{ title: string; imageUrl: string | null; children?: React.ReactNode }> = ({ title, imageUrl, children }) => (
    <div className="flex-1 min-w-[280px]">
        <h3 className="text-2xl font-bold mb-4 text-center text-indigo-400">{title}</h3>
        <div className="aspect-square bg-gray-800 rounded-2xl flex items-center justify-center p-2 shadow-inner">
            {imageUrl ? (
                <img src={imageUrl} alt={title} className="object-contain max-h-full max-w-full rounded-lg" />
            ) : (
                <div className="text-gray-500">{children || 'Image will appear here'}</div>
            )}
        </div>
    </div>
);


export const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImageUrl, generatedImageUrl, isLoading }) => {
  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold text-center mb-6">Results</h2>
      <div className="flex flex-wrap justify-center gap-8">
        <ImageBox title="Original" imageUrl={originalImageUrl}>
          Upload an image to start
        </ImageBox>
        <ImageBox title="Dyed Hair" imageUrl={generatedImageUrl}>
          {isLoading ? <Loader /> : 'Your generated image will appear here'}
        </ImageBox>
      </div>
    </div>
  );
};
