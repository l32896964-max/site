let index = 0;

function showSlide() {
    const slides = document.querySelector(".slides");
    const images = document.querySelectorAll(".slides img");

    const slideWidth = images[0].offsetWidth + 20;

    slides.style.transform = `translateX(-${index * slideWidth}px)`;
}

function nextSlide() {
    const total = document.querySelectorAll(".slides img").length;

    if (index < total - 3) {
        index++;
    } else {
        index = 0;
    }

    showSlide();
}

function prevSlide() {
    if (index > 0) {
        index--;
    }
    showSlide();
}

setInterval(nextSlide, 5000);

function scrollToContact() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}

function sendToTelegram(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;

    let message = `Заявка:%0AИмя: ${name}%0AТелефон: ${phone}`;

    let token = "ТВОЙ_TOKEN";
    let chat_id = "ТВОЙ_CHAT_ID";

    fetch(`https://api.telegram.org/bot${token}/sendMessage?chat_id=${chat_id}&text=${message}`)
    .then(() => alert("Заявка отправлена"));
}