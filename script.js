let slideIndex = 0;
showSlides();

function showSlides(){
    let i;
    let slides = document.getElementsByClassName ("testimonial");
    //slides = [test1, test2, test3, test4, test5]
for(i = 0; i< slides.length; i++) {
    slides[i].style.display = "none" ;
} 
slideIndex++;
if(slideIndex > slides.length) {
    slideIndex = 1;
}

slides[slideIndex -1].style.display ="block"
setTimeout(showSlides, 5000); //changes image every 5 seconds or 5000milliseconds.
}

// setTimeout(function you want to set the timeout on, time you prefer in milliseconds)

window.addEventListener("scroll", () => {
    document.querySelector("header")
    .classList.toggle("window-scroll",window.scrollY > 0 );
});

// Show/hide button on scroll

const scrollTopBtn =document.getElementById
("scrollTopBtn")

window.onscroll = function () {
    if  (document.body.scrollTop >20 || document.documentElement.scrollTop > 20) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display ="none";
    }
    };

    // Scroll to top when button is clicked
scrollTopBtn.addEventListener("click", function () {
    document.body.scrollTop = 0;  // for safari
    document.documentElement.scrollTop =0; //  for Chrome, Firefox, Internet Explorer, Opera Mini 
     });

     // Form functionality
     let form = document.getElementById("form");
     let formElements = form.elements;

     let regex = /^[a-zA-z0-9._%+-]+@[a-zA-z0-9.-]+\.[[a-zA-Z]{2,}$/;

     form.addEventListener("submit" , (e)  => {
        e.preventDefault();
        const firstName = formElements.firstName.value.trim();
         const lastName = formElements.lastName.value.trim();
          const email = formElements.email.value.trim();
           const phone = formElements.phone.value.trim();
            const date = formElements.date.value.trim();
             const time = formElements.time.value.trim();
              const reason = formElements.reason.value.trim();

              if (
                !firstName ||
                !lastName ||
                !email ||
                !phone ||
                !date ||
                !time ||
                !reason
              ) {
             Swal.fire({
                icon: "error" ,
                title: "Oops...",
                text: "please fill in all fields to ensure your appointment gets booked!",
                confirmButtonText: "OK"
             });
             return;
              }


              if (regex.test(email)) {
                Swal.fire({
                    icon: "success",
                    title: "Appointent Booked",
                    html: `Thanks for booking an appointment with us, ${firstName} ${lastName}.<br><br>We'll reach out to you soon!`,
                    confirmButtontext : "OK",
                });
                form.reset();
              } else {
                Swal.fire({
                icon: "error" ,
                title: "Oops...",
                text: "please fill in a vaid email address!",
                confirmButtontext: "OK",
                });
                return;
            }
        })

        // Mobile Header
        const menu = document.getElementById("menu");

        //Open the mobile header
        let openBtn = document.getElementById("openBtn");
        openBtn.addEventListener("click", () => {
            menu.classList.add("active");
        });

        //Close the mobile header
        let closeBtn = document.getElementById("closeBtn");
        closeBtn.addEventListener("click", () => {
            menu.classList.remove("active");
        });

        //Close the mobile header when a link is clicked
        const mediaQuery = window.matchMedia("max-width: 900px");

        // function to run when the query matches

        function handleMediaQuery(e) {
            if(e.matches) {
                const links = document.querySelectorAll("#menu a");
                links.forEach((link) =>{
                    link.addEventListener("click", () => {
                        menu.classList.remove("active");
                    });
                });
                menu.addEventListener("click", () => {
                    menu.classList.remove("active");
                });
            }
        }

        //initial check
        handleMediaQuery(mediaQuery);

        //listen for changes
        mediaQuery.addEventListener("change",  handleMediaQuery);