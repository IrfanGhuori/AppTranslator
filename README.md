
<p align='center'>
 <a href='https://github.com/sponsors/IrfanGhuori'>
  <img src='assets/img/image.png' width=150 />
 </a>
</p>

<p align='center'>
Please, consider <a href="https://github.com/sponsors/IrfanGhuori">sponsor this project ❤️</a> 
</p>



[![Behance](https://img.shields.io/badge/Behance-1769ff?logo=behance&logoColor=white)](https://behance.net/Irfan_Ghuori) [![Facebook](https://img.shields.io/badge/Facebook-%231877F2.svg?logo=Facebook&logoColor=white)](https://facebook.com/irfan.whitehead) 
[![Pinterest](https://img.shields.io/badge/Pinterest-%23E60023.svg?logo=Pinterest&logoColor=white)](https://pinterest.com/irfanghuori_) 
[![Instagram](https://img.shields.io/badge/Instagram-%23E4405F.svg?logo=Instagram&logoColor=white)](https://instagram.com/irfanghuoridev) 
[![LinkedIn](https://img.shields.io/badge/LinkedIn-%230077B5.svg?logo=LinkedIn&logoColor=white)](https://linkedin.com/in/irfan-ghuori) 
[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=GitHub&logoColor=white)](https://github.com/IrfanGhuori)
![Visitor Count](https://visitor-badge.laobi.icu/badge?page_id=IrfanGhuori.AppTranslator)

# AppTranslator
### Important: It works only on a hosting server. You can use any localhost like XAMPP, WAMP, etc.
**Version 2.0**


Beautiful and lightweight Google Translate plugin for websites, available as a jQuery plugin or React component.
Modern and lightweight translation with fully customizable language support.

## Table of Contents

- <a href="https://irfanghuori.github.io/AppTranslator/"> Demo </a>
- [CSS Example](#css-example)
- [Features](#features)
- [Folder Structure](#folder-structure)
- [Browser Support](#browser-support)
- [Available Google Language Codes](#available-google-language-codes)
- [Installation](#installation)
- [Usage](#usage)
- [Customization](#customization)
- [Notes](#notes)
- [License](#license)

## Demo

- Select a language from the language bar.
- The plugin will load Google Translate and automatically apply the selected language to the page.

## CSS Example

```css
.gt-btn{
    background:#007bff;
    color:#fff;
    padding:10px 20px;
    border:none;
    border-radius:5px;
    cursor:pointer;
}
.gt-btn:hover {
    opacity: 0.9;
}
```
I set simple HTML you can easily design it as you wish. It supports every open-source CSS framework like Bootstrap, Tailwind, Laravel, WordPressetc. You can also use custom CSS to style the buttons and layout.

## Features

- ✔ English & Urdu other
- ✔ Custom Language Buttons
- ✔ Hide Google Translate Top Bar
- ✔ Hide Google Branding & Links
- ✔ Lightweight & Fast
- ✔ Easy Integration
- ✔ Fully Customizable
- ✔ jQuery Plugin Based
- ✔ Responsive Design

## Folder Structure

``` bash
project/
│
├── index.html
├── style.css
└── google-translate-plugin.js
```
## Browser Support
- Chrome
- Firefox
- Edge
- Safari
- Opera

## Available Google Language Codes

| Language | Code    |
| -------- | ------- |
| English  | `en`    |
| Urdu     | `ur`    |
| Arabic   | `ar`    |
| Hindi    | `hi`    |
| Turkish  | `tr`    |
| French   | `fr`    |
| Chinese  | `zh-CN` |
| German   | `de`    |
| Spanish  | `es`    |
| Russian  | `ru`    |

More language codes can be found in the [Google Translate API documentation](https://cloud.google.com/translate/docs/languages).

## Installation

### npm

Install AppTranslator and its jQuery peer dependency:

```bash
npm install apptranslator jquery
```

Then load jQuery before the plugin in your page:

```html
<script src="node_modules/jquery/dist/jquery.min.js"></script>
<script src="node_modules/apptranslator/assets/google-translate-plugin.js"></script>
```

For React projects, install React and import the React component:

```bash
npm install apptranslator react react-dom
```

```jsx
import { ReactGoogleTranslate } from "apptranslator/react";

export default function LanguageSwitcher() {
  return <ReactGoogleTranslate />;
}
```

Pass custom languages with Google Translate language codes when needed:

```jsx
<ReactGoogleTranslate
  languages={[
    { code: "en", label: "English" },
    { code: "fr", label: "French" }
  ]}
  defaultLanguage="en"
/>
```

### Manual

1. Clone or download this repository.
2. Open `index.html` in a browser.
3. The project uses jQuery from CDN and the Google Translate script.
4. Use on the Localhost or any web server environment to test the translation functionality.(Important: Google Translate may not work properly when opened directly from the file system due to CORS restrictions.)

## Usage

1. Add a wrapper element with language buttons using `data-lang` attributes:

```html
<div id="translator">
  <ul>
    <li data-lang="en">English</li>
    <li data-lang="ur">Urdu</li>
    <li data-lang="de">German</li>
    <li data-lang="hi">हिन्दी</li>
  </ul>
</div>
```
OR 

```html
<div id="translator">
  <button class="gt-btn" data-lang="en">English</button>
  <button class="gt-btn" data-lang="ur">Urdu</button>
  <button class="gt-btn" data-lang="de">German</button>
  <button class="gt-btn" data-lang="hi">हिन्दी</button>
</div>
```

You can also use a `<select>` element. Set each option's `value` to its Google Translate language code:

```html
<div id="translator">
  <select aria-label="Choose a language">
    <option value="">Choose a language</option>
    <option value="en">English</option>
    <option value="ur">Urdu</option>
    <option value="de">German</option>
    <option value="hi">हिन्दी</option>
  </select>
</div>
```

For buttons and list items, use the `data-lang` attribute to specify each language code. For select options, use their `value` attribute (or `data-lang` if you prefer).

2. Include jQuery and the plugin script:

```html
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script src="assets/google-translate-plugin.js"></script>
```

3. Initialize the plugin:

```html
<script>
  $("#translator").customGoogleTranslate();
</script>
```

## Customization

- Change the default page language by passing options:

```js
$("#translator").customGoogleTranslate({
  defaultLanguage: "en"
});
```

- Add or remove supported languages by updating the `data-lang` buttons.
- Customize button styles in `assets/style.css`.

## Notes

- The plugin hides Google Translate branding and the native widget UI using CSS.
- It relies on Google Translate's external script, so translation requires an internet connection.

## Contributing

Contributions are welcome! If you want to help improve this project:

1. Fork the repository.
2. Create a new branch for your feature or fix.
3. Make your changes and add clear commit messages.
4. Open a pull request with a description of your changes.

Please keep changes simple and compatible with the existing plugin structure.

## License

This project is available under the MIT License. Feel free to reuse and adapt it for your own website.
--
<a href="https://www.buymeacoffee.com/irfanghuori" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" style="height: 60px !important;width: 217px !important;" ></a>
