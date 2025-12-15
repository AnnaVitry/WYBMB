"use client";
import { useState } from "react";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "Non",
      "Tu es sure?",
      "Et si je demandai gentillement?",
      "S'il te plaît :)",
      "Avec des petits bisoux?",
      "Ou une pizza 4 fromage?",
      "AVEC AU MOINS UN FROMAGE ITALIEN!",
      "MAIs euuuuuh... :(",
      "Mon petit ours :*(",
      "Je vais en mourir :(",
      "Ouaip j'suis morte",
      "ok Tu parle au fantôme de Anna",
      "S'te plait petit Tournesol",
      ":((((",
      "ALLEZ S'IL TE PLAIT",
      "Estoy muerto",
      "Non :(",
    ];

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="-mt-16 flex h-screen flex-col items-center justify-center">
      {yesPressed ? (
        <>
          <img src="https://64.media.tumblr.com/be0cf900f283ad29b2d0a1f44c52a821/6a9c8986f837ff55-05/s400x600/c0a31febc663585b8baef79e7250c0d130350373.gif" />
          <div className="my-4 px-4 text-4xl font-bold text-pink-400 text-center">YOUPIII!!! Je suis OFFICIELLEMENT la <b className="official">𝓟𝓮𝓽𝓲𝓽𝓮 𝓒𝓸𝓹𝓲𝓷𝓮</b>™ de Gaël Prodilailo!!♡</div>
        </>
      ) : (
        <>
          <img
            className="h-[200px]"
            src="https://gifdb.com/images/high/morning-hugs-from-milk-and-mocha-2ot87oyjfylo3mlw.webp"
          />
          <h1 className="my-4 px-4 text-4xl text-pink-400 text-center"><b>♡⁀➷ Veux tu être mon <b className="official">𝕻𝖊𝖙𝖎𝖙 𝕮𝖔𝖕𝖆𝖎𝖓</b>™?  </b>⋆</h1>
          <div className="flex items-center">
            <canvas
              id="confetti-canvas"
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                zIndex: 9999,
              }}
            />
            <button
              className={`mr-4 rounded bg-pink-300 px-4 py-2 font-bold text-white hover:bg-pink-700`}
              style={{ fontSize: yesButtonSize }}
              onClick={() => setYesPressed(true)}
            >
              Oui
            </button>
            <button
              onClick={handleNoClick}
              className=" rounded bg-gray-500 px-4 py-2 font-bold text-white hover:bg-gray-700"
            >
              {noCount === 0 ? "Non" : getNoButtonText()}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
