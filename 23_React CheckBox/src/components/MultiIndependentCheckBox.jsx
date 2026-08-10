import React, { useState } from 'react'

function MultiIndependentCheckBox() {
  const [isHtml, setIsHtml] = useState(false)
  const [isCss, setIsCss] = useState(false)
  const [isJs, setIsJs] = useState(false)
  
  return (
    <>
      <label htmlFor="html">
        <input
          type="checkbox"
          id="html"
          checked={isHtml}
          onChange={(e) => setIsHtml(e.target.checked)}
        />
        HTML
      </label>

      <br />

      <label htmlFor="css">
        <input
          type="checkbox"
          id="css"
          checked={isCss}
          onChange={(e) => setIsCss(e.target.checked)}
        />
        CSS
      </label>

      <br />

      <label htmlFor="js">
        <input
          type="checkbox"
          id="js"
          checked={isJs}
          onChange={(e) => setIsJs(e.target.checked)}
        />
        JavaScript
      </label>

      <br />
      <br />

      {isHtml && <p>Html is selected</p>}

      {isCss && <p>Css is selected</p>}

      {isJs && <p>JavaScript is selected</p>}
    </>
  );
}

export default MultiIndependentCheckBox
