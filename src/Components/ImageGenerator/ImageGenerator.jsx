import React, { useRef, useState } from 'react'
import './ImageGenerator.css'
import default_image from '../Assets/imaginix-image-generator.webp'

function ImageGenerator() {
    const [image_url, setImage_url] = useState("/");
    let inputRef = useRef(null);
    const [loading, setLoading] = useState(false);

   const imageGenerator = async () => {
     //console.log("Button clicked "); 
    const prompt = inputRef.current.value.trim();
    if (!prompt) return;
    setLoading(true);
    try {
      const response = await fetch(
        'https://router.huggingface.co/fal-ai/fal-ai/qwen-image',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.REACT_APP_HF_TOKEN}`,
          },
          body: JSON.stringify({
            prompt,
            num_inference_steps: 30,
            guidance_scale: 4,
            num_images: 1,
            enable_safety_checker: true,
            output_format: 'png',
            sync_mode: true,
          }),
        }
      );

      const data = await response.json();
      console.log('Fal.ai Response:', data);

      if (data.images && data.images.length > 0 && data.images[0].url) {
        setImage_url(data.images[0].url);
        setLoading(false);
      } else {
        alert('No image returned - check response format');
      }
    } catch (err) {
      console.error('Error calling Fal.ai API:', err);
      alert('Failed to generate image');
    }
  };

  return (
    <div className='ai-image-generator'>
        <div className="header">Imaginix</div>
        <div className="img-loading">
            <div className="image"><img src={image_url === "/"? default_image : image_url} alt="" /></div>
            <div className="loading">
                    <div className={loading?"loading-bar-full":"loading-bar"}></div>
                    <div className={loading?"loading-text":"display-none"}>Loading...</div>
            </div>      
        </div>
        <div className="search-box">
            <input type="text" ref={inputRef} className='search-input' placeholder='Describe What You Want To See'/>
            <div className="generate-btn" onClick={()=>{imageGenerator()}}>Generate</div>
        </div>
    </div>
  )
}

export default ImageGenerator