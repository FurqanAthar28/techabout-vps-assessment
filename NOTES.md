# Project Notes

## Setup Instructions

No installation or additional dependencies are required.

To run the project locally:

1. Clone or download the repository.
2. Open `index.html` in a browser.

This project is built using HTML, CSS, and JavaScript and runs completely on the client side.

---

## Implementation Approach

- Created the layout using semantic HTML5 elements.
- Added VPS plans and pricing information using HTML data attributes.
- Used JavaScript to handle:
  - Monthly and annual billing switching
  - USD and PKR currency conversion
  - Dynamic price updates without refreshing the page

- Built the styling from scratch using CSS.
- Added responsive layouts for different screen sizes.
- No external frameworks or libraries were used.

---

## Pricing Logic

- Monthly prices are used as the base prices.
- Annual billing applies a discount by charging for 10 months instead of 12.

Calculation:
Annual Price = Monthly Price × 10
Monthly Equivalent = Annual Price ÷ 12


Example:


Monthly Price: $10/month

Annual Price:
$10 × 10 = $100/year

Displayed Monthly Price:
$100 ÷ 12 = $8.33/month


---

## Currency Conversion

- Added support for switching between USD and PKR.
- Used a fixed exchange rate for conversion.
- Prices update instantly when the currency is changed.

---

## Responsive Design

The page is responsive and adjusts according to screen size:

- Desktop: Displays pricing cards in columns.
- Tablet: Adjusts spacing and card layout.
- Mobile: Stacks cards vertically.
