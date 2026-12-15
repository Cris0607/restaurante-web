# Restaurant Website

A small academic frontend project that renders a restaurant menu and demonstrates a browser-only order form. The interface uses HTML, CSS, vanilla JavaScript, and Bootstrap 5.3.8.

## Project status

`main` at `e91dc67` contains the dynamic menu. The version described here is `feature/pedidos-bootstrap` at `8733c53` and its documentation branch, which add the Bootstrap order form and order table.

## How it works

- [`index.html`](index.html) defines the menu, form, and order table and loads Bootstrap from jsDelivr.
- [`js/data.js`](js/data.js) provides the sample menu. [`js/app.js`](js/app.js) renders the menu and form choices, then appends orders to the table.
- Orders exist only in the page DOM. Refreshing the page clears them. This academic scope does not include an API, database, checkout, or payment service.

## Run locally

Open `index.html` in a browser or serve the folder with Python 3:

```sh
git clone --branch feature/pedidos-bootstrap https://github.com/Cris0607/restaurante-web.git
cd restaurante-web
python -m http.server 8080 --bind 127.0.0.1
```

Open [http://localhost:8080](http://localhost:8080). Internet access is needed for Bootstrap from the CDN. No package installation or build is required.

## Validation and limitations

For a manual check, open the menu, add an order with a fictitious name, and confirm that its table row disappears after a refresh. Use `node --check js/data.js` and `node --check js/app.js` to check syntax. The repo has no automated test suite.

**Security follow-up.** The order renderer currently inserts form input through [`innerHTML`](js/app.js), which interprets it as markup. Replace that rendering path with DOM element creation and `textContent` before accepting untrusted input in a public demo. [MDN documents the risk of assigning untrusted strings to innerHTML.](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)

## Contributions

Cristhian built the dynamic menu (`e91dc67`) and added the Bootstrap form and in-page order recording (`8733c53`).

**Author** · [Cristhian Guamán](https://github.com/Cris0607)
