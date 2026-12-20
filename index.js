const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const { isValidStateAbbreviation } = require('usa-state-validator');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

// changes to my project (home.html)
app.get('/', (req, res) => {
  res.sendFile('public/home.html', { root: __dirname });
});

app.get('/api/orders', async (req, res) => {
  console.log('Attempting to get all orders');

  const { data, error } = await supabase
  .from('orders')
  .select('*')
  .eq('status','pending')
  .order('created_at',{ascending:true});

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data'
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

// changing post end point 
app.post('/api/orders', async (req, res) => {
  console.log('Attempting to add order');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const name = req.body.name;
  const drink = req.body.drink;
  const temperature = req.body.temperature;
  const milk = req.body.milk;
  const syrup = req.body.syrup || null;
  const notes = req.body.notes || null;

  if (!name || !drink || !temperature || !milk) {
    res.statusCode = 400;
    res.json({
      message: `Complete all required fields`
    });
    return;
  }

  const { data, error } = await supabase
    .from('orders')
    .insert([
      {
        name:name,
        drink:drink,
        temperature:temperature,
        milk:milk,
        syrup:syrup,
        notes:notes
      },
    ])
    .select();

  if (error) {
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data'
    });
  } else {
    res.statusCode = 201;
    res.json({message: 'Order placed!',});
  }
});

// to update orders
app.patch('/api/orders/:id', async (req, res) => {
  const id = req.params.id;

  const { data, error } = await supabase
  .from('orders')
  .update({status: 'completed', completed_at: new Date().toISOString()})
  .eq('id',id)
  .eq('status','pending')
  .select();

  if (error) {
    console.error(error);
    return res.status(500).json
    ({
      message: 'An error occurred when attempting to complete order'
    });
  }
  if (data.length === 0 ){
    return res.status(404).json ({
      message: 'Order not found'
    })
  }
  res.json({message: 'Order completed!'});
});

// exactCup api integration 
// endpoint
let cachedUnits = null;
app.get('/api/units', async (req,res) => {
  try{
    if (cachedUnits){
      return res.json(cachedUnits);
    }
    const response =  await fetch( 
      'https://exactcup.github.io/api/v1/units.json'
    );
    if (!response.ok) {
      throw new Error('Unable to retrieve EactCup data');
    }
    const data = await response.json();
    const ingredientResponse = await fetch(
      'https://exactcup.github.io/api/v1/ingredients.json'
    ); 
    if (!ingredientResponse.ok) {
      throw new Error ("Ingredient data not found");
    }

    const ingredientData = await ingredientResponse.json(); 
    data.brownSugar = ingredientData.ingredients.find(
      ingredient => ingredient.slug === "brown-sugar"
    );
    if (!data.brownSugar){
      throw new Error ("Brown sugar data not found");
    }
    cachedUnits = data;

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Unable to retrieve conversion data'
    });
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
