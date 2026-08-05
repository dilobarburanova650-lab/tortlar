// ==========================
// CAKE STUDIO SCRIPT
// ==========================


// Buyurtma formasi

const orderForm = document.getElementById("orderForm");

if(orderForm){

    orderForm.addEventListener("submit", function(e){

        e.preventDefault();

        showMessage(
            "🎂 Buyurtmangiz qabul qilindi! Tez orada siz bilan bog'lanamiz."
        );

        orderForm.reset();

    });

}


// ==========================
// TOAST MESSAGE
// ==========================

function showMessage(text){

    const message = document.createElement("div");

    message.innerHTML = text;

    message.style.position = "fixed";
    message.style.bottom = "30px";
    message.style.right = "30px";
    message.style.background = "#ff4d8d";
    message.style.color = "white";
    message.style.padding = "18px 25px";
    message.style.borderRadius = "15px";
    message.style.fontSize = "16px";
    message.style.zIndex = "9999";
    message.style.boxShadow =
    "0 10px 30px rgba(0,0,0,.2)";

    document.body.appendChild(message);


    setTimeout(()=>{

        message.remove();

    },3000);

}


// ==========================
// HEADER SCROLL EFFECT
// ==========================

const header = document.querySelector("header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 50){

        header.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.15)";

    }

    else{

        header.style.boxShadow =
        "0 8px 20px rgba(0,0,0,.08)";

    }


});



// ==========================
// GALLERY IMAGE VIEW
// ==========================


const galleryImages =
document.querySelectorAll(".gallery-box img");


galleryImages.forEach(img=>{


    img.addEventListener("click",()=>{


        const popup =
        document.createElement("div");


        popup.style.position="fixed";
        popup.style.top="0";
        popup.style.left="0";
        popup.style.width="100%";
        popup.style.height="100%";
        popup.style.background=
        "rgba(0,0,0,.85)";
        popup.style.display="flex";
        popup.style.alignItems="center";
        popup.style.justifyContent="center";
        popup.style.zIndex="9999";
        popup.style.cursor="pointer";


        const bigImage =
        document.createElement("img");


        bigImage.src = img.src;


        bigImage.style.width="80%";
        bigImage.style.maxWidth="700px";
        bigImage.style.borderRadius="20px";


        popup.appendChild(bigImage);


        document.body.appendChild(popup);



        popup.onclick=()=>{

            popup.remove();

        };


    });


});



// ==========================
// SCROLL ANIMATION
// ==========================


const sections =
document.querySelectorAll("section");


const observer =
new IntersectionObserver((items)=>{


    items.forEach(item=>{


        if(item.isIntersecting){

            item.target.style.opacity="1";

            item.target.style.transform=
            "translateY(0)";

        }


    });


},
{
    threshold:0.15
});



sections.forEach(section=>{


    section.style.opacity="0";

    section.style.transform=
    "translateY(40px)";


    section.style.transition=
    "all .8s ease";


    observer.observe(section);


});



// ==========================
// BACK TO TOP BUTTON
// ==========================


const topButton =
document.createElement("button");


topButton.innerHTML="⬆";


topButton.style.position="fixed";
topButton.style.bottom="30px";
topButton.style.left="30px";
topButton.style.width="50px";
topButton.style.height="50px";
topButton.style.border="none";
topButton.style.borderRadius="50%";
topButton.style.background="#ff4d8d";
topButton.style.color="white";
topButton.style.fontSize="20px";
topButton.style.cursor="pointer";
topButton.style.display="none";
topButton.style.zIndex="999";


document.body.appendChild(topButton);



window.addEventListener("scroll",()=>{


    if(window.scrollY > 500){

        topButton.style.display="block";

    }

    else{

        topButton.style.display="none";

    }


});


topButton.onclick=()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


};



// ==========================
// START MESSAGE
// ==========================


console.log(
"🎂 Cake Studio website ishladi!"
);