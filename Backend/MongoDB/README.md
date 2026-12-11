MongooDB :-

show  all database:-
   show dbs
   


   create or Switch DB

 use dbName :-  create and switch


 show all collection
    
    show collection

Create collection
   db.createCollection('students')

delete collection
 db.collectionName.drop();

Rename collection

 db.collectionName.renameCollection('newCollection name')


Data Insert:-
  single:-
      db.collectionName.insertOne({
        name:"vinay yadav",
        age:22,
        cource:"IT"
      })


      db.collectionName.insertOne({
        _id: 1001
        name:"vinay yadav",
        age:22,
        cource:"IT"
      })




  Multiple:-
      db.collectionName.inertMany([
        {
            name:"rohit",
            age:"24",
            course:"java",
            city:"vanarash",
            fees:"2500"
        },
        {
            name:"rohit yadav",
            age:"24",
            course:"java",
            city:"vanarash",
            fees:"2500"
        },
        {
            name:"rohit kumar",
            age:"24",
            course:"java",
            city:"vanarash",
            fees:"2500"
        }

      ])




Read all data:-

  db.collectionName.find()
  db.collectionName.find().pretty


condition searching:-

  by name:-
    db.collectionName.find({name:"Rahul"})

  bt two condition:- if boyh condition  are true then works
    db..collectionName.find({
        course:"Mern",
        city:"Lucknow"
    })


Comparison operater:-

 $eq:- qual to
 $ne:- not equal to
 $gt:- greater than
 $gte:- greater than equal to
 $lt
 $lte
 $in:_ anyone from the give values
 $nin:- not  from given value


 Ex

  only return the greater value:-
   db.Students.find({
    age:{$gt:22}
   })


Logical oerater:

 $and
 $or
 $not
 $nor


 db.students.find({
  $and:[
    {age:{$gt:22}},
    {city:"priyagraj}
  ]
 })

Update :-
   updateeone:-
     db.students.updateOne(
      {name:"Amit},
      {$set:{name:"Amit Kumar}}
     )
     db.students.updateMany(
      {course:"MERN"},
      {$inc:{fees:2000}}
     )




++++++++++
Delete
==========


field delete:-
  db.students.updateOne(
    {name:"Amit kumar"},
    {$unset:{city:""}}
  )

Document delte:-
  db.students.deleteOne(
    {name:"Amit kumar"}
  )




------------------------------------------------------------------

 npm i init -y
  npm i mongodb



tyu98765434567890--=-90987653edcfvghvjbknlm;,'.
645
87]4\[]p[oi98y75645321``12345?

