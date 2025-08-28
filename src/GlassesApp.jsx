import React, { useState } from "react";
import dataGlasses from "./dataGlasses";
import "./App.css";

export default function GlassesApp() {
  const [selectedGlasses, setSelectedGlasses] = useState(null);

  return (
    <div className="app">
      <h1>TRY GLASSES APP ONLINE</h1>

      {/* Models song song */}
      <div className="models">
        {/* Model có kính */}
        <div className="model">
          <img src="/glassesImage/model.jpg" alt="model" />
          {selectedGlasses && (
            <>
              <img
                src={selectedGlasses.url}
                alt="glasses"
                className="glasses"
              />
              <div className="info">
                <h3>{selectedGlasses.name}</h3>
                <p>{selectedGlasses.desc}</p>
              </div>
            </>
          )}
        </div>

        {/* Model không kính */}
        <div className="model">
          <img src="/glassesImage/model.jpg" alt="model" />
        </div>
      </div>

      {/* Danh sách kính */}
      <div className="glasses-list">
        {dataGlasses.map((glasses) => (
          <img
            key={glasses.id}
            src={glasses.url}
            alt={glasses.name}
            onClick={() => setSelectedGlasses(glasses)}
          />
        ))}
      </div>
    </div>
  );
}
