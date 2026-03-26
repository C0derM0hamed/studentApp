# StudentApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
## Key Concepts

### SPA vs MPA

A Single Page Application (SPA) loads one page initially and then updates the content dynamically without refreshing the whole page. This makes the experience faster and smoother, more like a mobile app.

A Multi Page Application (MPA) loads a new page from the server every time the user navigates somewhere. It’s simpler in structure but slower in user experience because of full page reloads.

In short, SPA focuses on performance and user experience, while MPA follows the traditional web approach.

---

### MVC vs MVVM in Angular

In the MVC pattern, the Controller handles the logic and updates the View based on changes in the Model.

In the MVVM pattern, the ViewModel acts as a bridge between the View and the Model, and data binding keeps everything in sync automatically.

Angular uses MVVM:

* The component acts as the ViewModel
* The template represents the View
* Services and data models represent the Model

---

### Angular Component Files

Each Angular component is typically split into four main files.

The TypeScript file (.ts) contains the logic, such as functions, variables, and API calls.
The HTML file (.html) defines the structure of the user interface.
The CSS or SCSS file handles the styling of the component.
The spec file (.spec.ts) is used for testing the component.

Together, they separate concerns clearly: logic, structure, design, and testing.

---

### Interpolation

Interpolation is a way to display data from the component inside the template using double curly braces.

For example:

```html
<h1>{{ title }}</h1>
```

Angular reads the template, detects the interpolation syntax, and replaces it with the value from the component. If the value changes, Angular automatically updates the view.

It works through Angular’s change detection mechanism, which keeps the UI in sync with the underlying data.

