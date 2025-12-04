function updateRatingValue(value)
{
    document.getElementById("ratingValue").textContent = value;
}

function submitFeedback(event)
{
    event.preventDefault();

    const form = document.getElementById("feedbackForm");
    const container = document.querySelector(".form-container");
    const successMessage = document.getElementById("message");

    if (!form.checkValidity()) {
        return false;
    }

    const data = {
        name: document.getElementById("name").value,
        subject: document.getElementById("subject").value,
        rating: document.getElementById("rating").value,
        comments: document.getElementById("comments").value
    };
    console.log("Feedback Data Submitted:", data);
    form.style.display = 'none';
    successMessage.style.display = 'block';
    setTimeout(() => {
        successMessage.style.display = 'none';
        form.reset();
        form.style.display = 'block';
        updateRatingValue(3);
        container.scrollIntoView({ behavior: 'smooth' });
    }, 5000);

    return true;
}
document.addEventListener('DOMContentLoaded', () => {
    updateRatingValue(document.getElementById("rating").value);
});