// const date= document.getElementById('dob');
// const birthDate = new Date(dob);
// const today = new Date();
// if(dob){
// let age = today.getFullYear() - birthDate.getFullYear();
// const monthDifference = today.getMonth() - birthDate.getMonth();
// if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
// age--;
//  }

// document.getElementById('result').textContent = `Your age is: ${age} years old.`;

// }else {
//  document.getElementById('result').textContent = 'Please enter a valid date of birth.';
// }

 document.addEventListener('click', function() {
      const calbtn = document.getElementById('CAL-BTN'); // Correct variable name

      calbtn.addEventListener('click', function() {
        const dob = document.getElementById('dob').value; // Get the date input value
        if (dob) {
          const birthDate = new Date(dob);
          const today = new Date();
          let age = today.getFullYear() - birthDate.getFullYear();
          const monthDifference = today.getMonth() - birthDate.getMonth();
          const dayDifference = today.getDate() - birthDate.getDate();

          if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
            age--; // Adjust if birthday hasn't happened yet this year
          }
          let month = monthDifference < 0 ? 12 + monthDifference : monthDifference;
        let day = dayDifference < 0 ? new Date(today.getFullYear(), today.getMonth(), 0).getDate() + dayDifference : dayDifference;

          document.getElementById('result').textContent = `Your age is: ${age} years, ${month} months, and ${day} days old.`;
        } else {
          document.getElementById('result').textContent = 'Please enter a valid date of birth.';
        }
      });
    });