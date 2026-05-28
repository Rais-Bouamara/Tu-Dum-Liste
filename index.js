import express from "express"
import dotenv from "dotenv"
import { createClient } from "@supabase/supabase-js"

const app = express()
const port = 3000

//lit le fichier .env
dotenv.config()


//on utilise le moteur de template JS
app.set("view engine" , "ejs")

//mes asset et mon styles sont dans le dossier public
app.use(express.static('tartanpion'))

//permet de lire correctement le contenue des donné envoyer par le formulaire
app.use(express.urlencoded({extended:true}))

//base de donnée
const supabase = createClient(process.env.SUPABASE_URL,process.env.SUPABASE_KEY)

app.get('/', async(req, res) => {
 const { data, error } = await supabase
    .from('Tu Dum List')
    .select('*')
console.log(data)

  res.render("home.ejs" ,{"user" : user})
})

//route qui affiche le formulaire pour creer une tache
app.get("/add",(req,rep) => {
  rep.render("add.ejs")
}) 
//route qui recoit les donné du formulaire
app.post("/add",async(req,rep) => {

  //console.log(req.body)
  await supabase.from('Tu Dum List').insert([req.body])
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})