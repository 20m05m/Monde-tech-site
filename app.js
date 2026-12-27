<script src="script.js">

window.addEventListener("load", function () {
    alert("welcome to monde mwakoi website enjoy");
});

const shopButtons = document.querySelectorAll(".btn");

shopButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
        event.preventDefault();
        alert("thank you mushemi for buying");
    });
});
</script>
