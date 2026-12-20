# 377_final_project

# ONEU Women's Morning Time Cafe
## Project Description

The OneU Women's Morning Time Cafe is a web application designed to upgrade the ordering process for their cafe. OneU is a Christian Ministry and the University of Maryland, College Park and this is for their women's ministry events.

Previously, the women submitted thier orders by entering data into a shared Google Sheet. This made it difficult on the barista end to organize and complete orders while making drinks. 

This application serves customers by creating an easy way to enter in drink orders. It also serves the barista by creating order tickets and calculating ingredient totals. The ingredient totals inform the barista on how much to buy before events. 

## Features
- Supabase database integration
- Customizable drink ordering form
- Current order ticket system
- Automatic ingredient conversions using ExactCup API
- Drink quanity chart using Chart.js
- Order confirmation message using SweetAlert2

## Technology used
- HTML
- CSS
- JavaScript
- Node.js
- Supabase / PostgreSQL
- ExactCup API
- Chart.js
- SweetAlert2
- Vercel

## Target Browsers
This application is designed for desktop browsers like Google Chrome.

## Live Application
[Women's Morning Time Café](https://377finalprojectsaffell-of4gpwic0-377-final-project-saffell.vercel.app/home.html)

## Developer Manual 
[View Developer Manual](docs/developer-manual.md)

## Credits
Developed by Isabel Saffell for INST377 by Professor Anmol Dash at the University of Maryland, College Park. 

[Ingredient density data by ExactCup](https://exactcup.github.io/)


# Developer Manual 

## System Overview 
This application uses HTML, CSS and JavaScript for the frontend and Node.js for the backend. Supabase provides persistent databasestorage, and ExactCtup is used foringredient conversion. 

## Prerequisites
- Node.js and npm
- Git
- Supabase account 
- Vercel account 

## Clone Repo
```bash 
git clone https://github.com/isaffell/377_final_project.git
cd 377_final_project 
```

## Dependency Installation
```bash 
npm install
```

## Database Configuration 
Create a Supabase project and configure the orders table with the full_orders_and_times.sql file in the database folder. The orders table stores the following:
- Order ID
- Customer name
- Drink selection
- Temperature
- Milk selection
- Syrup
- Notes
- Order status
- Creation and completion timestamps

## Environment Variables
Create a .env file in the root project repo. 
```env 
SUPABASE_URL: your_supabase_url
SUPABASE_KEY: your_supabase_url
```
Add .env in a .gitignore file. Do not commit this file to GitHub. 

## Running the Application 
Start the development server 
```bash 
npm start 
```
Open the application at: 
http://localhost:3000

This is only to test the application locally, through Vercel the application is deployed. 

## API documentation
- GET '/' displays the homepage 
- GET '/api/orders' retrieves pending orders from Supabase
- POST '/api/orders' inserts a new order into Supabase
- PATCH '/api/orders/:id' marks an order as completed
- GET '/api/units' retrieves measurement and ingredient data from ExactCup 

### GET '/api/orders'
Retrieves pending orders and sorts them by oldest to newest. 

### POST '/api/orders'
Creates a new order using JSON data from the frontend form. 

An example of this data: 
```json
{
  "name": "Test Customer",
  "drink": "latte",
  "temperature": "iced",
  "milk": "oat milk",
  "syrup": "sf vanilla",
  "notes": ""
}
```
### PATCH '/api/orders/:id'
Updates the order's status to completed. The completed orders stay in the database but are removed from the barista workspace. 

### GET '/api/units'
Retrieves volume an ingredient conversion data for milk and brown sugar from ExactCup. The milk measurements are converted from millileters to cups, and the brown sugar is converted from teaspoons to grams. 

External endpoints: 
- https://exactcup.github.io/api/v1/units.json
- https://exactcup.github.io/api/v1/ingredients.json

## Testing 
Testing was performed during development and after deployment to Vercel. 

Testing procedures: 
1. Submit a test order through the order page
2. Verify the data is stored in Supabase
3. Verify the order appears as a ticket in the barista workspace
4. Verify the ingredients are correctly updated for the order
5. Verify the chart on the barista workspace is up to date with the drink count
6. Complete an order and verify it is logged as completed in Supabase
7. Confirm ingredient totals and the chart are updated with the drink ticket completed
8. Repeat the tests on the deployed Vercel site

## Known Limitations 
- Ingredient calculations are predefined recipie quanities, like 180mL of milk
- The application is only designed for desktop browsing
- There is not yet authentication for the barista page
- Past orders are not displayed on the website

## Future Development 
- Implement authentication for barista workspace
- Create historical order analytics to see customer favorites
- Create customer accounts 
- Improve platform to be suited for mobile and desktop use

## Deployment 
The application is deployed using Vercel and is connected to the GitHub repo. The SUPABASE_URL and SUPABASE_KEY must be configured in Vercel for deployment to work. 

