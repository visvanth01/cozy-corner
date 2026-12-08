const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const formData = new FormData(bookingForm);

        const booking = {
            customer_name: formData.get("name"),
            email: formData.get("email"),
            booking_date: formData.get("date"),
            booking_time: formData.get("time"),
            guests: Number(formData.get("guests")),
            seating: formData.get("seat"),
            birthday: formData.get("birthday") === "on",
            notes: formData.get("notes")
        };

        try {
            console.log("Booking JavaScript is running!");
            const response = await fetch("https://cozy-corner01.onrender.com/api/bookings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(booking)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            alert("Your reservation has been booked successfully!");
            bookingForm.reset();

        } catch (error) {
            console.error("Booking error:", error);
            alert("Sorry, we couldn't complete your booking. Please try again.");
        }
    });
}
