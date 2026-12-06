# CarbonScore -- Carbon Footprint Calculator

CarbonScore is a front-end web application that helps users estimate
their carbon footprint from everyday activities and understand ways to
reduce their environmental impact.

The project provides a step-by-step interface for entering travel and
electricity usage, viewing an estimated footprint, reading eco-friendly
tips, exploring carbon-offset ideas, and sharing thoughts with the
community.

## Features

-   **User details / Introduction:** Starts the user journey and
    collects the details required by the interface.
-   **Carbon footprint calculator:** Accepts activity information such
    as:
    -   Car company, model, vehicle age, fuel type, and distance
        travelled
    -   Bus fuel type, vehicle age, and distance travelled
    -   Bike company, model, vehicle age/type, and distance travelled
    -   Electricity consumption in kWh
    -   Flight hours
-   **Results and chart:** Displays the calculated emissions and a chart
    to help users understand the contribution of different activities.
-   **Personalized eco tips:** Shows suggestions based on the user's
    calculated footprint and the activity contributing the most
    emissions.
-   **Carbon-offset ideas:** Presents ways to think about offsetting
    emissions, including tree-planting and renewable-energy suggestions.
-   **Community section:** Allows users to enter their name and share a
    message or thought.
-   **Responsive layout:** Uses CSS media queries to adapt the interface
    for smaller screens.

## Technology Stack

-   **HTML5** -- page structure and form elements
-   **CSS3** -- layout, styling, responsive design, and visual effects
-   **JavaScript** -- navigation, input handling, emission calculations,
    results, tips, and community interactions
-   **Chart.js** -- chart visualization

## Project Flow

1.  Open the introduction page.
2.  Enter the requested details and continue to the calculator.
3.  Fill in the travel, electricity, and flight information.
4.  View the estimated carbon footprint and chart.
5.  Continue to the eco tips section.
6.  Explore the carbon-offset section.
7.  Visit the community section to share a message.

## Project Files

A typical project folder can be arranged like this:

``` text
CarbonScore/
├── index.html
├── style.css
└── script.js
```

-   `index.html` contains the page sections, forms, input fields, and
    buttons.
-   `style.css` contains the visual design and responsive styling.
-   `script.js` contains the application logic and calculations.

## How to Run

1.  Download or clone the project folder.
2.  Keep `index.html`, `style.css`, and `script.js` in the same folder
    (unless the file paths in the HTML are changed).
3.  Open `index.html` in a modern web browser.
4.  Enter sample activity details and move through the steps.

No backend server is required for the front-end version described here.
An internet connection may be needed to load the Chart.js library if it
is included through a CDN.

## Notes

-   The displayed footprint is an estimate based on the emission factors
    and calculation logic defined in `script.js`.
-   Results depend on the values entered by the user and the emission
    factors configured in the project.
-   The project is an educational awareness tool; its estimates should
    not be treated as an official carbon audit.

## Future Improvements

-   Save user results and community posts using a database.
-   Add user accounts and secure authentication.
-   Provide downloadable reports of footprint results.
-   Expand emission-factor data and cite authoritative sources.
-   Improve accessibility and add input validation for all fields.

## Author

Add your name, course, college, and contact details here.
