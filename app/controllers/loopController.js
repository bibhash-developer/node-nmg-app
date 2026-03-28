import nodemailer from 'nodemailer';
import Queue from 'bull';

/* -------------------- Reverse Array -------------------- */
export const reverseLoops = (req, res) => {
  try {
    const data = [3, 5, 6, 2, 7, 8, 4, 9];
    const reversed = [];

    for (let i = data.length-1; i >= 0; i--) {
      reversed.push(data[i - 1]);
    }

    res.status(200).json({ message: "Successfully.", data: reversed });
  } catch (error) {
    res.status(400).json({ message: "Error.", data: error.message });
  }
};


/* -------------------- Sum of Array -------------------- */
export const sumLoop = (req, res) => {
  try {
    const data = [3, 5, 6, 2, 7, 8, 4, 9];
    const sum = data.reduce((total, value) => total + value, 0);

    res.status(200).json({ success: "Successfully sum of array", sum });
  } catch (error) {
    res.status(400).json({ error: "Something went wrong", message: error.message });
  }
};


/* -------------------- Max & Second Max -------------------- */
export const maxValue = (req, res) => {
  try {
    const data = [50, 6, 5, 6, 2, 7, 8, 4, 9];
    let max = data[0];
    let secondMax = 0;

    for (const n of data) {
      if (n > max) {
        secondMax = max;
        max = n;
      } else if (n > secondMax && n !== max) {
        secondMax = n;
      }
    }

    res.status(200).json({ success: "Fetched max value", max, secondMax });
  } catch (error) {
    res.status(400).json({ error: "Error fetching max value", message: error.message });
  }
};


/* -------------------- Ascending Order -------------------- */
export const ascValue = (req, res) => {
  try {
    const data = [50, 6, 5, 6, 2, 7, 8, 4, 9];
    data.sort((a, b) => a - b);

    res.status(200).json({ success: "Ascending order", data });
  } catch (error) {
    res.status(400).json({ error: "Something went wrong", message: error.message });
  }
};

///============================================================


let array = [5, 2, 9, 1, 3];

let length = array.length;

for (let i = 0; i < length - 1; i++) {
    for (let j = 0; j < length - i - 1; j++) {
        if (array[j] > array[j + 1]) {
            // Swap values
            let temp = array[j];
            array[j] = array[j + 1];
            array[j + 1] = temp;
        }
    }
}



/* -------------------- String Reverse -------------------- */
export const stringReverse = (req, res) => {
  try {
    const fullname = 'bibhash kumar';
    const reversed = fullname.split('').reverse().join('');

    res.status(200).json({ success: "Successfull", data: reversed });
  } catch (error) {
    res.status(400).json({ error: "Something went wrong", message: error.message });
  }
};


/* -------------------- Factorial -------------------- */
export const facetorialno = (req, res) => {
  try {
    const data = [1, 2, 3, 4, 5];
    const result = data.reduce((a, b) => a * b, 1);

    res.status(200).json({ success: "Successfully.", data: result });
  } catch (error) {
    res.status(400).json({ error: "Error.", message: error.message });
  }
};


/* -------------------- Prime Numbers -------------------- */
export const primeNo = (req, res) => {
  try {
    const data = [1, 2, 3, 4, 5];
    const evens = data.filter(v => v % 2 === 0);

    res.status(200).json({ success: "Successfull.", data: evens });
  } catch (error) {
    res.status(400).json({ error: "Something went wrong", message: error.message });
  }
};


/* -------------------- Duplicate Values -------------------- */
export const dublicateValue = (req, res) => {
  try {
    const data = [1, 2, 3, 4, 5, 4, 2];
    const duplicates = data.filter((v, i) => data.indexOf(v) !== i);

    res.status(200).json({ success: "Successfull.", data: duplicates });
  } catch (error) {
    res.status(400).json({ error: "Something went wrong", message: error.message });
  }
};

//=======================================================================
// $array = [1, 2, 3, 2, 4, 3, 5];
// $duplicates = [];

// for ($i = 0; $i < count($array); $i++) {
//     for ($j = $i + 1; $j < count($array); $j++) {
//         if ($array[$i] === $array[$j] && !in_array($array[$i], $duplicates)) {
//             $duplicates[] = $array[$i];
//         }
//     }
// }

// print_r($duplicates);

//-------------------
/* -------------------- Send Mail -------------------- */
export const mailSend = (req, res) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'your_email@gmail.com',  // replace
      pass: 'your_app_password'      // use Gmail App Password
    }
  });

  const mailOptions = {
    from: '"Your Name" <your_email@gmail.com>',
    to: 'receiver@example.com',
    subject: 'Hello from Node.js',
    text: 'This is a plain text email',
    html: '<b>This is an HTML email 🚀</b>'
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) return res.status(400).json({ error: error.message });
    res.status(200).json({ success: "Email sent", info });
  });
};


/* -------------------- Bull Queue -------------------- */
const emailQueue = new Queue('email', {
  redis: { host: '127.0.0.1', port: 6379 }
});

export const queeJob = async (req, res) => {
  const jobs = [
    { email: 'bibhashs245@gmail.com', mobile: '8804380394', username: 'Bibhash kumar' },
    { email: 'test1@gmail.com', mobile: '9999999999', username: 'Test User 1' },
    { email: 'test2@gmail.com', mobile: '8888888888', username: 'Test User 2' }
  ];

  for (const job of jobs) {
    await emailQueue.add(job);
  }

  emailQueue.process(async (job) => {
    console.log(`📧 Sending email to ${job.data.email}`);
  });

  res.json({ message: "Jobs added to queue!" });
};



/* -------------------- Throttling and Debouncing -------------------- */

//Debouncing
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}


// Throttling

function throttle(fn, limit) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= limit) {
      last = now;
      fn(...args);
    }
  };
}