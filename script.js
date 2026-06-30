const getUserBtn = document.querySelector("#getUserBtn");
const loadingText = document.querySelector("#loading");
const userCard = document.querySelector("#userCard");

const userImg = document.querySelector("#userImg");
const userName = document.querySelector("#userName");
const userEmail = document.querySelector("#userEmail");
const userCity = document.querySelector("#userCity");

getUserBtn.addEventListener("click", () => {
  loadingText.style.display = "block";
  userCard.style.display = "none";

  fetch("https://randomuser.me/api/")
    .then(response => response.json())
    .then(data => {
      const user = data.results[0];

      userImg.src = user.picture.large;
      userName.textContent = user.name.first + " " + user.name.last;
      userEmail.textContent = user.email;
      userCity.textContent = user.location.city;

      loadingText.style.display = "none";
      userCard.style.display = "block";
    })
    .catch(() => {
      loadingText.style.display = "none";
      alert("Failed to load user");
    });
});