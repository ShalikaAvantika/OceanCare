
$(document).ready(function() {

    // 1. Contact Form
    $("#contact-form").on("submit", function(event) {
        event.preventDefault();

        $("#contact-form").hide();
        $("#thank-you").show();
    });


    // 2. Newsletter Form
    $("#newsletter-form").on("submit", function(event) {
        event.preventDefault();

        $("#newsletter-form").hide();
        $("#newsletter-thank-you").show();
    });


    // Newsletter Change Event
    $("#newsletter-frequency").on("change", function() {
        let frequency = $(this).val();

        if (frequency === "weekly") {
            $("#frequency-message").text("You will receive weekly updates.");
        } else if (frequency === "monthly") {
            $("#frequency-message").text("You will receive monthly updates.");
        } else {
            $("#frequency-message").text("");
        }
    });


    // 3. Volunteer Form
    $("#volunteer-form").on("submit", function(event) {
        event.preventDefault();

        $("#volunteer-form").hide();
        $("#volunteer-message").show();
    });


    // 4. Donation Form
    $("#donation-form").on("submit", function(event) {
        event.preventDefault();

        $("#donation-form").hide();
        $("#donation-message").show();
    });


    // 5. Feedback Form
    $("#feedback-form").on("submit", function(event) {
        event.preventDefault();

        $("#feedback-form").hide();
        $("#feedback-thank-you").show();
    });


    // Click Event
    $("#action-button").on("click", function() {
        $("#action-message").text("Thank you for caring about our oceans!");
    });


    // Change Event
    $("#feedback-rating").on("change", function() {
        $("#rating-message").text("Thank you for rating OceanCare!");
    });


    // Mouse Move Event
    $(".action-hero").on("mousemove", function() {
        $(this).css("background-color", "#d9f1f2");
    });

    $(".action-hero").on("mouseleave", function() {
        $(this).css("background-color", "");
    });


    // Keypress Event
    $("#contact-message").on("keypress", function() {
        let length = $(this).val().length + 1;
        $("#character-count").text("Characters: " + length);
    });


    // Focus Event
    $("input, textarea, select").on("focus", function() {
        $(this).css("border", "2px solid #087e83");
    });

    $("input, textarea, select").on("blur", function() {
        $(this).css("border", "1px solid #b8cdd6");
    });

});
