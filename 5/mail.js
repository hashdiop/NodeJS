let nodemailer = require('nodemailer');

let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'hashdiop97@gmail.com',
    pass: 'mot-de-passe-app'
  }
});

let mailOptions = {
  from: 'hashdiop97@gmail.com',
  to: 'hashdiop97@gmail.com',
  subject: 'Sending Email using Node.js',
  text: 'That was easy!'
};

transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});