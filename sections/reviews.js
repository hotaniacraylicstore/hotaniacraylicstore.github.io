/* HOTANI ACRYLIC STORE - CUSTOMER FEEDBACK INVITATION
   Do not display invented testimonials or ratings.
*/
(function () {
    const section = document.getElementById("customer-reviews");
    if (!section) return;
    section.innerHTML = `
        <div class="section-container">
            <div class="section-heading">
                <span class="section-subtitle">Your Feedback Matters</span>
                <h2>Share Your HOTANI Experience</h2>
                <p>Purchased from us? We would love to hear your honest feedback.</p>
            </div>
            <div class="feedback-invitation">
                <span class="feedback-mark" aria-hidden="true">“</span>
                <h3>Your review helps us serve you better.</h3>
                <p>Tell us about your product, delivery and shopping experience.</p>
                <a class="feedback-button" href="https://wa.me/923336461771?text=Assalam%20o%20Alaikum%2C%20I%20would%20like%20to%20share%20feedback%20about%20my%20HOTANI%20order." target="_blank" rel="noopener noreferrer">Share Feedback on WhatsApp</a>
            </div>
        </div>
    `;
})();