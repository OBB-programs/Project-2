const form = document.getElementById("bookingform");
const bookingList = document.getElementById("bookinglist");

let bookings = [];

// Load saved bookings when page opens
const savedBookings =  JSON.parse(localStorage.getItem("bookings"));

if (savedBookings) {
  bookings = savedBookings;

  bookings.forEach(function(item) {
    addBookingtoPage(item);
  });
}

//FORM SUBMIT
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;

  const booking = {
    name: name,
    service: service,
    date: date
  };

  bookings.push(booking);

  localStorage.setItem("bookings", JSON.stringify(bookings));

  addBookingtoPage(booking);

  form.reset();
});

// Function to display booking
function addBookingtoPage(item) {
  const li = document.createElement("li");
  li.textContent = item.name + " booked " + item.service + " on " + item.date;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  deleteBtn.onclick = function() {
    li.remove();

    bookings = bookings.filter(function(booking) {
      return !(
        booking.name === item.name &&
        booking.service === item.service &&
        booking.date === item.date
      );
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));
  };

  li.appendChild(deleteBtn);
  bookingList.appendChild(li);
}
