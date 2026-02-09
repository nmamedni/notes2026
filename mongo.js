const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

if (process.argv.length === 4) {
  console.log(`one more argument (importance) is expected to add "${process.argv[3]}" to the notes`)
  process.exit(1)
}

const password = process.argv[2]
// const url = `mongodb+srv://fullstack:${password}@cluster0.a5qfl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`
// const url = `mongodb+srv://natalimamedniyazova_db_user:${password}@cluster0.461zzem.mongodb.net/noteApp?retryWrites=true&w=majority&appName=Cluster0`
const url = `mongodb+srv://natalimamedniyazova_db_user:${password}@cluster0.461zzem.mongodb.net/testNoteApp?retryWrites=true&w=majority&appName=Cluster0`

mongoose.set('strictQuery',false)
mongoose.connect(url, { family: 4 })

const noteSchema = new mongoose.Schema({
  content: String,
  important: Boolean,
})

const Note = mongoose.model('Note', noteSchema)

if (process.argv.length > 4) {
  const content = process.argv[3]
  const important = Boolean(process.argv[4])

  // const note = new Note({
  //   content: 'Mongoose makes things easy',
  //   important: true,
  // })
  const note = new Note({ content, important })

  note.save().then(result => {
    console.log('note saved!')
    mongoose.connection.close()
  })
}
else {
  Note.find({ important: true }).then(result => {
    console.log('Important notes:')
    result.forEach(note => {
      console.log(note)
    })
    mongoose.connection.close()
  })
}