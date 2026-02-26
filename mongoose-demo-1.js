const mongoose = require('mongoose');

mongoose.set("strictQuery", true);
mongoose.connect('mongodb://localhost:27017/test'); //OR
//mongoose.connect('mongodb://127.0.0.1:27017/test');
if(typeof(Storage) !== "undefined") { // this means storage was never created
  if (sessionStorage.clickcount) { // if sessionStorage exists Add 1
    sessionStorage.clickcount = Number(sessionStorage.clickcount)+1;
  } else { // if sessionStorage does not exist, create it and set it to 1
    sessionStorage.clickcount = 1;
  }
  document.getElementById("result").innerHTML = "You have clicked the button " + sessionStorage.clickcount + " time(s) in this session.";
} else {
  document.getElementById("result").innerHTML = "Sorry, your browser does not support web storage...";
}

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function() {
  // we're connected!
});
