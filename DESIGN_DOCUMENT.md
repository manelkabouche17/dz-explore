# Design Document — DZ Explore
## Discover the Beauty of Algeria

**Project type:** Tourism website prototype  
**Technologies:** HTML5, CSS3, JavaScript, LocalStorage  
**Deployment target:** GitHub Pages

## 1. Website idea and description

DZ Explore is a tourism website prototype designed to help visitors discover tourist destinations in Algeria. The website presents destination information, allows users to search and filter places, and provides a simple form for requesting guided tours.

The project addresses the difficulty of finding organized introductory information about Algerian tourist destinations and tour experiences in one place. The prototype focuses on a clear, responsive interface and simulates the main interactions without requiring a server-side application.

### Objectives
- Present selected tourist destinations in Algeria.
- Make destination discovery easier through search and category filters.
- Allow tourists to submit and review demo tour reservations.
- Provide a simple administrator interface to demonstrate destination management.

### Scope and assumptions
This is an academic front-end prototype. It does not implement real authentication, a server database, payment processing, email notifications or live tour availability. Data is stored in the visitor's browser using LocalStorage. The administrator panel is a demonstration interface and is not secured.

## 2. Identification of actors

| Actor | Description | Main responsibilities |
|---|---|---|
| Visitor | Any person who accesses the website without submitting a booking. | Browse, search, filter and view destination information. |
| Tourist | A visitor who wants to request a guided tour. | Submit a booking, view its confirmation/reference and cancel a reservation. |
| Administrator | A person responsible for maintaining website content. | Add and delete destination entries and view submitted reservations. |

A tourist can also perform all visitor actions. In the prototype, actor roles are simulated through the available interface rather than a real account system.

## 3. Functional requirements

| ID | Requirement | Actor | Description |
|---|---|---|---|
| FR01 | Browse destinations | Visitor, Tourist | The system displays a list of available destinations. |
| FR02 | Search destinations | Visitor, Tourist | The user can search by destination name, location or description. |
| FR03 | Filter destinations | Visitor, Tourist | The user can filter the list by category. |
| FR04 | View destination details | Visitor, Tourist | The user can open a detailed view of a selected destination. |
| FR05 | Submit tour booking | Tourist | The tourist submits name, email, destination, date and group size. |
| FR06 | View booking confirmation | Tourist | The system displays a confirmation message and reference number. |
| FR07 | Cancel reservation | Tourist | The tourist can remove a reservation from the local prototype. |
| FR08 | Add destination | Administrator | The administrator can add a destination with its details. |
| FR09 | Delete destination | Administrator | The administrator can remove a destination from the displayed list. |
| FR10 | View all reservations | Administrator | The administrator can view demo bookings submitted in the browser. |

## 4. Non-functional requirements

- **Usability:** The interface should be simple and easy to navigate.
- **Responsive design:** The website should adapt to desktop, tablet and mobile screens.
- **Performance:** The pages should load quickly and avoid unnecessary dependencies.
- **Compatibility:** The prototype should work in modern web browsers.
- **Maintainability:** HTML, CSS and JavaScript should be separated into organized files.
- **Availability:** The website should be publicly accessible after deployment using GitHub Pages.
- **Privacy and security:** The prototype should not request payment details or sensitive personal information. LocalStorage is not a secure database.

## 5. Use Case Modeling

### 5.1 Use case diagram

The diagram identifies the actors and the main functions they can perform in the DZ Explore system.

```mermaid
flowchart LR
  Visitor([Visitor])
  Tourist([Tourist])
  Admin([Administrator])

  subgraph System["DZ Explore - Tourism Website"]
    UC1([Browse destinations])
    UC2([Search destinations])
    UC3([Filter by category])
    UC4([View destination details])
    UC5([Submit tour booking])
    UC6([View booking confirmation])
    UC7([Cancel reservation])
    UC8([Add destination])
    UC9([Delete destination])
    UC10([View all reservations])
  end

  Visitor --- UC1
  Visitor --- UC2
  Visitor --- UC3
  Visitor --- UC4
  Tourist --- UC1
  Tourist --- UC2
  Tourist --- UC4
  Tourist --- UC5
  Tourist --- UC6
  Tourist --- UC7
  Admin --- UC8
  Admin --- UC9
  Admin --- UC10
```

### 5.2 Use case descriptions

**UC01 — Browse destinations**
- Primary actor: Visitor
- Preconditions: The website is open.
- Main flow: The visitor opens the Destinations section; the system displays destination cards.
- Postcondition: The visitor can select a destination.

**UC02 — Search and filter destinations**
- Primary actor: Visitor
- Preconditions: Destination list is available.
- Main flow: The visitor enters a keyword or selects a category; the system updates the displayed results.
- Postcondition: Matching destinations are displayed.

**UC03 — View destination details**
- Primary actor: Visitor
- Preconditions: At least one destination is displayed.
- Main flow: The visitor selects “Discover more”; the system displays the destination description and location.
- Postcondition: The visitor can decide whether to request a tour.

**UC04 — Submit a tour booking**
- Primary actor: Tourist
- Preconditions: The tourist has selected a destination and has valid form information.
- Main flow: The tourist enters their name, email, preferred date and group size, then submits the form. The system validates the fields, saves a demo booking in LocalStorage and displays a reference number.
- Alternative flow: If required information is missing or invalid, the browser displays validation feedback.
- Postcondition: The demo booking appears in “My reservations”.

**UC05 — Cancel a reservation**
- Primary actor: Tourist
- Preconditions: A reservation exists in the current browser.
- Main flow: The tourist selects Cancel; the system removes the selected reservation and refreshes the list.
- Postcondition: The reservation is no longer displayed.

**UC06 — Manage destinations**
- Primary actor: Administrator
- Preconditions: The administrator opens the demo control panel.
- Main flow: The administrator enters destination information to add a destination, or selects Delete beside an existing destination.
- Postcondition: The destination list is updated in LocalStorage.

**UC07 — View reservations**
- Primary actor: Administrator
- Preconditions: The administrator opens the demo control panel.
- Main flow: The system displays the demo reservations stored in the browser.
- Postcondition: The administrator can review the submitted booking information.

## 6. Prototype implementation

| File | Purpose |
|---|---|
| `index.html` | Defines the website structure, navigation, destination area, booking form and dialogs. |
| `style.css` | Defines colors, typography, layout and responsive behavior. |
| `script.js` | Implements destination search/filtering, details, booking management and the admin demo panel. |
| `use-case-diagram.mmd` | Contains the Mermaid source for the use case diagram. |

### Prototype pages/sections
The prototype is a single-page website with Home, Destinations, About, Book a Tour, My Reservations and an Administrator Demo panel.

### Data storage
JavaScript LocalStorage stores demo destination and reservation data in the current browser. Clearing browser data may remove these records. The data is not shared between different visitors or devices.

## 7. Testing plan

| Test ID | Action | Expected result |
|---|---|---|
| T01 | Open the website | Home page and destination cards appear. |
| T02 | Search for “Tipaza” | Tipaza appears in the results. |
| T03 | Select the “History” category | Only history destinations appear. |
| T04 | Open a destination details view | Details dialog displays the selected destination. |
| T05 | Submit a valid booking | Confirmation message and reference number appear. |
| T06 | Cancel a reservation | The selected reservation disappears. |
| T07 | Add a destination in Admin demo | New destination appears in the destination list. |
| T08 | Delete a destination in Admin demo | Selected destination disappears. |
| T09 | Open Admin demo after a booking | Reservation appears in the admin list. |
| T10 | View the site on a narrow screen | Layout adapts to mobile width. |

## 8. Deployment using GitHub Pages

1. Create a GitHub repository named `dz-explore`.
2. Upload the website files to the repository root.
3. Open the repository's Settings tab.
4. Select Pages from the left-side menu.
5. Under Build and deployment, choose Deploy from a branch.
6. Select the `main` branch and the `/ (root)` folder, then save.
7. Wait for GitHub Pages to publish the website.
8. Open the deployment URL, normally `https://YOUR-USERNAME.github.io/dz-explore/`.

## 9. Conclusion

DZ Explore demonstrates the main stages of a small web development project: defining the website idea, identifying actors, specifying functional and non-functional requirements, modeling use cases, implementing a front-end prototype and preparing deployment through GitHub Pages. The prototype provides a foundation that could later be extended with authentication, a database and real reservation services.
