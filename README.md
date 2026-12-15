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

The form requires a customer name with visible characters, a dish from the menu, and a positive whole-number quantity. Menu items and order rows use DOM nodes and [`textContent`](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent) so the browser displays customer input as plain text.

To check this in a browser, add an order with the customer name `<strong>Sample</strong>` and verify that the table shows the literal characters. Try submitting a blank name, zero, or a fractional quantity. Refresh to clear the table. Use `node --check js/data.js` and `node --check js/app.js` to check syntax. The repo has no automated test suite.

## Contributions

Cristhian built the dynamic menu (`e91dc67`) and added the Bootstrap form and in-page order recording (`8733c53`).

**Author** · [Cristhian Guamán](https://github.com/Cris0607)
