import React from 'react'

function GroupCheckBox() {
  // const [isHtml, setIsHtml] = useState(false)
  // const [isCss, setIsCss] = useState(false)
  // const [isJs, setIsJs] = useState(false)

  const [languages, setLanguages] = useState({
    html: false,
    css: false,
    js: false,
  });

  function handleChange(e) {
    const { id, checked } = e.target;
    setLanguages({
      ...languages,
      [id]: checked,
    });
  }

  const isAllChecked = Object.values(languages).every(
    Boolean /*(itm) => itm === true*/,
  );
  console.log(isAllChecked);

  function handleSelectAll(e) {
    const { checked } = e.target;

    setLanguages({
      html: checked,
      css: checked,
      js: checked,
    });
  }

  return (
    <>
      <label htmlFor="all">
        <input type="checkbox" id="all" onChange={handleSelectAll} />
        All
      </label>

      <br />
      <br />

      <label htmlFor="html">
        <input
          type="checkbox"
          id="html"
          checked={languages.html}
          onChange={handleChange}
        />
        HTML
      </label>

      <br />

      <label htmlFor="css">
        <input
          type="checkbox"
          id="css"
          checked={languages.css}
          onChange={handleChange}
        />
        CSS
      </label>

      <br />

      <label htmlFor="js">
        <input
          type="checkbox"
          id="js"
          checked={languages.js}
          onChange={handleChange}
        />
        JavaScript
      </label>

      <br />
      <br />

      {languages.html && <p>Html is selected</p>}

      {languages.css && <p>Css is selected</p>}

      {languages.js && <p>JavaScript is selected</p>}
    </>
  );
}

export default GroupCheckBox
