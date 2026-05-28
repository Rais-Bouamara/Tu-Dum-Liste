import express from "express"
const app = express()
const port = 3000

//on utilise le moteur de template JS
app.set("view engine" , "ejs")

//mes asset et mon styles sont dans le dossier public
app.use(express.static('tartanpion'))


app.get('/', (req, res) => {
  const user = {
    
    prenom:"Sarah", nom:"LaPlusBelle"
  }
  res.render("home.ejs" ,{"user" : user})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})