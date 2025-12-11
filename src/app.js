const express=require('express')

const {engine}=require('express-handlebars')
const myconnection=require('express-myconnection')
const bodyParser=require('body-parser')
const mysql=require('mysql2')

//importar rputes
const tasksRoutes=require('./routes/tasks')

const app=express()
app.set('puerto',3000)


app.use(bodyParser.urlencoded({
    extended:true
}));
app.use(bodyParser.json());

app.listen(app.get('puerto'),()=>{
    console.log('El servidor esta escuchando en el puerto',app.get('puerto'));
    
})

app.use(myconnection(mysql,{
    host:'localhost',
    user:'root',
    password:'',
    port:'3306',
    database:'crud_db'
},'single'));

//set-propiedad que es views y lleva la ruta donde va estar las vistas 
//dirname--ruta donde se encuntra la aplicacion
//hbs en ves de html
app.set('views',__dirname+'/views');
app.engine('.hbs',engine({
    extname:'.hbs',
}))
        
app.set('view engine','hbs');

app.use('/',tasksRoutes);

app.get('/',(req,res)=>{
    res.render('index');
})

//48