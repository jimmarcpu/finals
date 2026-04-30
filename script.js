document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent! (Connect this form to Cloudflare Worker for production use.)");
});
