const https = require('https');
const fs = require('fs');

const file = fs.createWriteStream('public/hotel-bg.jpg');
https.get('https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', function(response) {
  if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
    https.get(response.headers.location, function(redirectResponse) {
      redirectResponse.pipe(file);
    });
  } else {
    response.pipe(file);
  }
});
