import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
:root {
  /* Indigo */
  /* Cozy Woody Palette */
  --color-brand-50:  #fcf9f6;   /* Soft linen white */
  --color-brand-100: #f4ede6;   /* Warm oatmeal beige */
  --color-brand-200: #e2d2c3;   /* Muted sandstone */
  --color-brand-500: #b18b5e;   /* Polished honey oak */
  --color-brand-600: #9b7447;   /* Aged caramel brown */
  --color-brand-700: #7c5d3b;   /* Vintage walnut */
  --color-brand-800: #624833;   /* Deep mahogany */
  --color-brand-900: #3f3127;   /* Dark espresso brown */



  /* Grey */
  /* Warm Neutral Greys (cozy + woody feel) */
  --color-grey-0: #fffdfa;        /* Off-white parchment */
  --color-grey-50: #f8f3ef;       /* Creamy ivory */
  --color-grey-100: #f0e7df;      /* Warm eggshell */
  --color-grey-200: #e1d4c8;      /* Soft stone beige */
  --color-grey-300: #cbbcae;      /* Light warm taupe */
  --color-grey-400: #b0a293;      /* Mid taupe */
  --color-grey-500: #8d7f70;      /* Muted brown-grey */
  --color-grey-600: #6f6256;      /* Deep mushroom */
  --color-grey-700: #564a3f;      /* Aged wood brown */
  --color-grey-800: #3f352d;      /* Dark walnut */
  --color-grey-900: #2b2420;      /* Deep espresso */

/* 
  --color-grey-0: #1c1815;
  --color-grey-50: #25201c;
  --color-grey-100: #312922; dark mode
  --color-grey-200: #41362e;
  --color-grey-300: #59483e;
  --color-grey-400: #736155;
  --color-grey-500: #958576;
  --color-grey-600: #b8a999;
  --color-grey-700: #d8cbbf;
  --color-grey-800: #ede4db;
  --color-grey-900: #faf5ef; */


  --color-blue-100: #e0f2fe;
  --color-blue-700: #0369a1;
  --color-green-100: #dcfce7;
  --color-green-700: #15803d;
  --color-yellow-100: #fef9c3;
  --color-yellow-700: #a16207;
  --color-silver-100: #e5e7eb;
  --color-silver-700: #374151;
  --color-indigo-100: #e0e7ff;
  --color-indigo-700: #4338ca;

  --color-red-100: #fee2e2;
  --color-red-700: #b91c1c;
  --color-red-800: #991b1b;

  --backdrop-color: rgba(255, 255, 255, 0.1);

  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0px 0.6rem 2.4rem rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 2.4rem 3.2rem rgba(0, 0, 0, 0.12);

  --border-radius-tiny: 3px;
  --border-radius-sm: 5px;
  --border-radius-md: 7px;
  --border-radius-lg: 9px;

  /* For dark mode */
  --image-grayscale: 0;
  --image-opacity: 100%;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  padding: 0;
  margin: 0;

  /* Creating animations for dark mode */
  transition: background-color 0.3s, border 0.3s;
}

html {
  font-size: 62.5%;
}

body {
  font-family: "Poppins", sans-serif;
  color: var(--color-grey-700);

  transition: color 0.3s, background-color 0.3s;
  min-height: 100vh;
  line-height: 1.5;
  font-size: 1.6rem;
}

input,
button,
textarea,
select {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
}

*:disabled {
  cursor: not-allowed;
}

select:disabled,
input:disabled {
  background-color: var(--color-grey-200);
  color: var(--color-grey-500);
}

input:focus,
button:focus,
textarea:focus,
select:focus {
  outline: 2px solid var(--color-brand-600);
  outline-offset: -1px;
}

/* Parent selector, finally 😃 */
button:has(svg) {
  line-height: 0;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
}

p,
h1,
h2,
h3,
h4,
h5,
h6 {
  overflow-wrap: break-word;
  hyphens: auto;
}

img {
  max-width: 100%;

  /* For dark mode */
  filter: grayscale(var(--image-grayscale)) opacity(var(--image-opacity));
}


/* FOR DARK MODE

--color-brand-50:  #1e1915;   
--color-brand-100: #2a221c;   
--color-brand-200: #3a2e26;   
--color-brand-500: #8a6a4a;   
--color-brand-600: #a17c56;  
--color-brand-700: #c29b6b;   
--color-brand-800: #e1c5a4;   
--color-brand-900: #f7ece0;   


--color-blue-100: #075985;
--color-blue-700: #e0f2fe;
--color-green-100: #166534;
--color-green-700: #dcfce7;
--color-yellow-100: #854d0e;
--color-yellow-700: #fef9c3;
--color-silver-100: #374151;
--color-silver-700: #f3f4f6;
--color-indigo-100: #3730a3;
--color-indigo-700: #e0e7ff;

--color-red-100: #fee2e2;
--color-red-700: #b91c1c;
--color-red-800: #991b1b;

--backdrop-color: rgba(0, 0, 0, 0.3);

--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.4);
--shadow-md: 0px 0.6rem 2.4rem rgba(0, 0, 0, 0.3);
--shadow-lg: 0 2.4rem 3.2rem rgba(0, 0, 0, 0.4);

--image-grayscale: 10%;
--image-opacity: 90%;
  */

`;

export default GlobalStyles;
